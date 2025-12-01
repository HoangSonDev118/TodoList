import { useState, useCallback } from 'react'
import Box from "@mui/material/Box"
import {
  DndContext,
  DragOverlay,
  closestCorners,
  pointerWithin,
  getFirstCollision,
  useSensor,
  useSensors,
  MouseSensor,
  TouchSensor,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import ListColumns from './ListColumns/ListColumns'
import Column from './ListColumns/Columns/Columns'
import CardItem from './ListColumns/Columns/ListCards/Card/CardItem'
import { useBoardStore } from '~/stores'

function BoardContent({ board }) {
  const { updateListOrder, updateCardOrderInList, moveCardInBoard } = useBoardStore()
  const [activeDragItemId, setActiveDragItemId] = useState(null)
  const [activeDragItemType, setActiveDragItemType] = useState(null)
  const [activeDragItemData, setActiveDragItemData] = useState(null)
  const [oldColumnWhenDraggingCard, setOldColumnWhenDraggingCard] = useState(null)

  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint: { distance: 10 },
  })
  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: { delay: 250, tolerance: 5 },
  })
  const sensors = useSensors(mouseSensor, touchSensor)

  const findColumnByCardId = (cardId) => {
    return board?.lists?.find(list => list.cards?.some(card => card.id === cardId))
  }

  const handleDragStart = (event) => {
    const { active } = event
    const activeId = active?.id
    const activeData = active?.data?.current

    setActiveDragItemId(activeId)
    setActiveDragItemType(activeData?.type)
    setActiveDragItemData(activeData)

    if (activeData?.type === 'card') {
      setOldColumnWhenDraggingCard(findColumnByCardId(activeId))
    }
  }

  const handleDragOver = (event) => {
    if (activeDragItemType === 'column') return

    const { active, over } = event
    if (!active || !over) return

    const activeId = active.id
    const overId = over.id

    const activeColumn = findColumnByCardId(activeId)
    const overColumn = findColumnByCardId(overId) || 
      board?.lists?.find(list => list.id === overId)

    if (!activeColumn || !overColumn) return
    if (activeColumn.id === overColumn.id) return

    const activeCardIndex = activeColumn.cards.findIndex(c => c.id === activeId)
    const overCardIndex = overColumn.cards.findIndex(c => c.id === overId)

    let newIndex
    if (overId === overColumn.id) {
      newIndex = overColumn.cards.length
    } else {
      const isBelowOverItem = over && active.rect.current.translated &&
        active.rect.current.translated.top > over.rect.top + over.rect.height
      const modifier = isBelowOverItem ? 1 : 0
      newIndex = overCardIndex >= 0 ? overCardIndex + modifier : overColumn.cards.length
    }

    const newLists = board.lists.map(list => {
      if (list.id === activeColumn.id) {
        return {
          ...list,
          cards: list.cards.filter(c => c.id !== activeId),
          cardOrderIds: list.cardOrderIds.filter(id => id !== activeId),
        }
      }
      if (list.id === overColumn.id) {
        const activeCard = activeColumn.cards.find(c => c.id === activeId)
        const newCards = [...list.cards]
        newCards.splice(newIndex, 0, { ...activeCard, listId: overColumn.id })
        return {
          ...list,
          cards: newCards,
          cardOrderIds: newCards.map(c => c.id),
        }
      }
      return list
    })

    useBoardStore.setState(state => ({
      currentBoard: { ...state.currentBoard, lists: newLists }
    }))
  }

  const handleDragEnd = async (event) => {
    const { active, over } = event

    if (!active || !over) {
      resetDragState()
      return
    }

    if (activeDragItemType === 'card') {
      const activeId = active.id
      const overId = over.id

      const activeColumn = findColumnByCardId(activeId)
      const overColumn = findColumnByCardId(overId) || 
        board?.lists?.find(list => list.id === overId)

      if (!activeColumn || !overColumn) {
        resetDragState()
        return
      }

      if (oldColumnWhenDraggingCard?.id !== overColumn.id) {
        const newCardIndex = overColumn.cards.findIndex(c => c.id === activeId)
        await moveCardInBoard(activeId, oldColumnWhenDraggingCard.id, overColumn.id, newCardIndex)
      } else {
        const oldIndex = oldColumnWhenDraggingCard.cards.findIndex(c => c.id === activeId)
        const newIndex = overColumn.cards.findIndex(c => c.id === overId)

        if (oldIndex !== newIndex) {
          const newCardOrderIds = arrayMove(overColumn.cardOrderIds, oldIndex, newIndex)
          await updateCardOrderInList(overColumn.id, newCardOrderIds)
        }
      }
    }

    if (activeDragItemType === 'column') {
      if (active.id !== over.id) {
        const oldIndex = board.lists.findIndex(l => l.id === active.id)
        const newIndex = board.lists.findIndex(l => l.id === over.id)
        const newListOrderIds = arrayMove(board.listOrderIds, oldIndex, newIndex)
        await updateListOrder(board.id, newListOrderIds)
      }
    }

    resetDragState()
  }

  const resetDragState = () => {
    setActiveDragItemId(null)
    setActiveDragItemType(null)
    setActiveDragItemData(null)
    setOldColumnWhenDraggingCard(null)
  }

  const collisionDetectionStrategy = useCallback((args) => {
    if (activeDragItemType === 'column') {
      return closestCorners({ ...args })
    }

    const pointerIntersections = pointerWithin(args)
    if (!pointerIntersections?.length) return []

    let overId = getFirstCollision(pointerIntersections, 'id')
    if (overId) {
      const checkColumn = board?.lists?.find(list => list.id === overId)
      if (checkColumn) {
        overId = closestCorners({
          ...args,
          droppableContainers: args.droppableContainers.filter(
            container => container.id !== overId && 
            checkColumn.cardOrderIds?.includes(container.id)
          ),
        })[0]?.id
      }
      return [{ id: overId }]
    }
    return []
  }, [activeDragItemType, board?.lists])

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetectionStrategy}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <Box sx={{
        bgcolor: board?.background || ((theme) =>
          theme.palette.mode === 'dark' ? '#34495e' : '#1565c0'),
        width: '100%',
        height: (theme) => theme.todo.boardContentHeight,
        display: 'flex',
        overflowX: 'auto'
      }}>
        <ListColumns board={board} />
      </Box>

      <DragOverlay dropAnimation={{ duration: 200, easing: 'ease' }}>
        {!activeDragItemType && null}
        {activeDragItemType === 'column' && (
          <Column list={activeDragItemData} />
        )}
        {activeDragItemType === 'card' && (
          <CardItem card={activeDragItemData} />
        )}
      </DragOverlay>
    </DndContext>
  )
}

export default BoardContent
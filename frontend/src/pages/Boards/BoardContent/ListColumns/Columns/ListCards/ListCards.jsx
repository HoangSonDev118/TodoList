import Box from "@mui/material/Box"
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import CardItem from './Card/CardItem'

function ListCards({ cards = [], listId }) {
  return (
    <SortableContext items={cards.map(c => c.id)} strategy={verticalListSortingStrategy}>
      <Box
        sx={{
          display: 'flex',
          overflowY: "auto",
          flexDirection: 'column',
          px: 1,
          pb: 1,
          gap: 1,
          minHeight: cards.length === 0 ? '10px' : 'auto',
          maxHeight: '400px',
          '&::-webkit-scrollbar': { width: '6px' },
          '&::-webkit-scrollbar-thumb': {
            bgcolor: '#bfc4ce',
            borderRadius: '3px',
          },
        }}
      >
        {cards.map((card) => (
          <CardItem key={card.id} card={card} listId={listId} />
        ))}
      </Box>
    </SortableContext>
  )
}

export default ListCards
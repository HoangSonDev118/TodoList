import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import AppBar from '~/components/AppBar/AppBar'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import BoardBar from './BoardBar/BoardBar'
import BoardContent from './BoardContent/BoardContent'
import { useBoardStore } from '~/stores'

function Board() {
  const { boardId } = useParams()
  const { currentBoard, isLoading, fetchBoardById, clearCurrentBoard } = useBoardStore()

  useEffect(() => {
    if (boardId) {
      fetchBoardById(boardId)
    }
    return () => clearCurrentBoard()
  }, [boardId, fetchBoardById, clearCurrentBoard])

  if (isLoading || !currentBoard) {
    return (
      <Container disableGutters maxWidth={false} sx={{ height: '100vh' }}>
        <AppBar />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: 'calc(100vh - 58px)',
          }}
        >
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Loading board...</Typography>
        </Box>
      </Container>
    )
  }

  return (
    <Container disableGutters maxWidth={false} sx={{ height: '100vh' }}>
      <AppBar />
      <BoardBar board={currentBoard} />
      <BoardContent board={currentBoard} />
    </Container>
  )
}

export default Board
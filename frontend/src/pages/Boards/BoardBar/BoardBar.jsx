import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import IconButton from "@mui/material/IconButton"
import Tooltip from "@mui/material/Tooltip"
import Button from "@mui/material/Button"
import StarBorderIcon from "@mui/icons-material/StarBorder"
import StarIcon from "@mui/icons-material/Star"
import MoreHorizIcon from "@mui/icons-material/MoreHoriz"
import FilterListIcon from "@mui/icons-material/FilterList"
import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt"

function BoardBar({ board }) {
  const navigate = useNavigate()
  const [isStarred, setIsStarred] = useState(board?.isStarred || false)

  const handleToggleStar = () => {
    setIsStarred(!isStarred)
  }

  const darkenColor = (color, percent) => {
    if (!color || !color.startsWith('#')) return 'rgba(0,0,0,0.3)'
    const num = parseInt(color.replace('#', ''), 16)
    const amt = Math.round(2.55 * percent)
    const R = Math.max((num >> 16) - amt, 0)
    const G = Math.max((num >> 8 & 0x00FF) - amt, 0)
    const B = Math.max((num & 0x0000FF) - amt, 0)
    return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`
  }

  return (
    <Box
      sx={{
        width: "100%",
        height: (theme) => theme.todo.boardBarHeight,
        px: 2,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        bgcolor: board?.background 
          ? darkenColor(board.background, 20)
          : (theme) => theme.palette.mode === "dark" ? "#1d2125" : "#0747a6",
      }}
    >
      {/* LEFT */}
      <Box display="flex" alignItems="center" gap={1}>
        <Tooltip title="Back to boards">
          <IconButton 
            size="small" 
            onClick={() => navigate("/")}
            sx={{ 
              color: "white",
              "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
            }}
          >
            <ArrowBackIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>

        <Typography
          variant="h6"
          sx={{ 
            color: "white", 
            fontWeight: 600, 
            fontSize: "1rem",
            ml: 0.5,
          }}
        >
          {board?.title || "Untitled Board"}
        </Typography>

        <Tooltip title={isStarred ? "Unstar" : "Star"}>
          <IconButton 
            size="small" 
            onClick={handleToggleStar}
            sx={{ 
              color: isStarred ? "#f2d600" : "rgba(255,255,255,0.7)",
              "&:hover": { 
                bgcolor: "rgba(255,255,255,0.15)",
              },
            }}
          >
            {isStarred ? <StarIcon sx={{ fontSize: 18 }} /> : <StarBorderIcon sx={{ fontSize: 18 }} />}
          </IconButton>
        </Tooltip>
      </Box>

      {/* RIGHT */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
        <Tooltip title="Filter cards">
          <IconButton 
            size="small"
            sx={{ 
              color: "rgba(255,255,255,0.8)",
              "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
            }}
          >
            <FilterListIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>

        <Button
          size="small"
          startIcon={<PersonAddAltIcon sx={{ fontSize: 18 }} />}
          sx={{
            color: "white",
            bgcolor: "rgba(255,255,255,0.2)",
            fontSize: "0.8125rem",
            px: 1.5,
            "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
          }}
        >
          Share
        </Button>

        <Tooltip title="More options">
          <IconButton 
            size="small"
            sx={{ 
              color: "rgba(255,255,255,0.8)",
              "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
            }}
          >
            <MoreHorizIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  )
}

export default BoardBar

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import TextField from "@mui/material/TextField"
import Badge from "@mui/material/Badge"
import Tooltip from "@mui/material/Tooltip"
import IconButton from "@mui/material/IconButton"
import InputAdornment from "@mui/material/InputAdornment"
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone"
import HelpOutlineIcon from "@mui/icons-material/HelpOutline"
import CloseIcon from "@mui/icons-material/Close"
import SearchIcon from "@mui/icons-material/Search"
import DashboardIcon from "@mui/icons-material/Dashboard"
import ModeSelect from "~/components/ModeSelect/ModeSelect"
import Profiles from './Menus/Profiles'

function AppBar() {
  const navigate = useNavigate()
  const [searchValue, setSearchValue] = useState("")
  const [isSearchFocused, setIsSearchFocused] = useState(false)

  return (
    <Box
      sx={{
        width: "100%",
        height: (theme) => theme.todo.appBarHeight,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 2,
        bgcolor: (theme) =>
          theme.palette.mode === "dark" ? "#1d2125" : "#0052cc",
        borderBottom: (theme) =>
          theme.palette.mode === "dark" 
            ? "1px solid rgba(255,255,255,0.1)" 
            : "none",
      }}
    >
      {/* Left side */}
      <Box 
        sx={{ 
          display: "flex", 
          alignItems: "center", 
          gap: 1,
          cursor: "pointer",
        }}
        onClick={() => navigate("/")}
      >
        <DashboardIcon sx={{ color: "white", fontSize: 24 }} />
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "white",
            fontSize: "1.125rem",
            letterSpacing: "-0.5px",
          }}
        >
          ToDoList
        </Typography>
      </Box>

      {/* Right side */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <TextField
          placeholder="Search..."
          size="small"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setIsSearchFocused(false)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "rgba(255,255,255,0.7)", fontSize: 20 }} />
              </InputAdornment>
            ),
            endAdornment: searchValue && (
              <InputAdornment position="end">
                <CloseIcon
                  fontSize="small"
                  sx={{ color: "rgba(255,255,255,0.7)", cursor: "pointer" }}
                  onClick={() => setSearchValue("")}
                />
              </InputAdornment>
            ),
          }}
          sx={{
            width: isSearchFocused ? 280 : 200,
            transition: "width 0.2s ease",
            "& .MuiOutlinedInput-root": {
              bgcolor: "rgba(255,255,255,0.1)",
              borderRadius: "6px",
              "& input": {
                color: "white",
                fontSize: "0.875rem",
                "&::placeholder": {
                  color: "rgba(255,255,255,0.6)",
                  opacity: 1,
                },
              },
              "& fieldset": {
                border: "none",
              },
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.15)",
              },
              "&.Mui-focused": {
                bgcolor: "rgba(255,255,255,0.2)",
              },
            },
          }}
        />

        <ModeSelect />

        <Tooltip title="Notifications">
          <IconButton size="small" sx={{ color: "white" }}>
            <Badge 
              color="error" 
              variant="dot"
              sx={{
                "& .MuiBadge-badge": {
                  top: 2,
                  right: 2,
                },
              }}
            >
              <NotificationsNoneIcon sx={{ fontSize: 22 }} />
            </Badge>
          </IconButton>
        </Tooltip>

        <Tooltip title="Help">
          <IconButton size="small" sx={{ color: "white" }}>
            <HelpOutlineIcon sx={{ fontSize: 22 }} />
          </IconButton>
        </Tooltip>

        <Profiles />
      </Box>
    </Box>
  )
}

export default AppBar

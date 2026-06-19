import './App.css'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CssBaseline from '@mui/material/CssBaseline'
import IconButton from '@mui/material/IconButton'
import TextField from '@mui/material/TextField'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import NotificationsIcon from '@mui/icons-material/Notifications'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'




function App() {
  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #c3d9f7 0%, #d4c4f7 35%, #f0c6e8 70%, #fcd5ce 100%)',
      }}
    >
      <CssBaseline />



      {/* Right side: top bar + main + footer */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* 2. Top bar */}
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: 'rgba(255, 255, 255, 0.35)',
            backdropFilter: 'blur(10px)',
            color: '#1e293b',
          }}
        >
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Dashboard
            </Typography>
            <IconButton sx={{ color: '#1e293b' }}>
              <NotificationsIcon />
            </IconButton>
            <IconButton sx={{ color: '#1e293b' }}>
              <AccountCircleIcon />
            </IconButton>
          </Toolbar>
        </AppBar>

        {/* 3. Main content */}
        <Box sx={{ flexGrow: 1, p: 3, marginTop: 25 }}>
          <Card
            sx={{
              maxWidth: 420,
              mx: 'auto',
              bgcolor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(8px)',
              borderRadius: 3,
              boxShadow: '0 12px 40px rgba(0, 0, 0, 0.12)',
            }}
          >
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography variant="h6">Sign In</Typography>
              <TextField
                id="outlined-basic"
                variant="outlined"
                placeholder="Enter your Name"
                fullWidth
              />
              <Button variant="contained" color="primary">
                Sign In
              </Button>
            </CardContent>
          </Card>
        </Box>

        {/* 4. Footer */}
        <Box
          component="footer"
          sx={{
            py: 2,
            px: 3,
            borderTop: 1,
            borderColor: 'divider',
            bgcolor: 'rgba(255, 255, 255, 0.35)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Typography variant="body2" color="text.secondary" align="center">
            © 2026 My Dashboard · v1.0.0
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

export default App

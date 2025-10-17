import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Button from '@mui/material/Button'

export default function Nav(){
  return (
    <AppBar position="sticky" color="transparent" elevation={0} className="backdrop-blur-sm">
      <Toolbar className="container mx-auto px-4">
        <div className="flex-1 font-semibold text-lg">Your Name</div>
        <div className="space-x-2">
          <Button href="#about">About</Button>
          <Button href="#projects">Projects</Button>
          <Button href="#contact" variant="contained">Contact</Button>
        </div>
      </Toolbar>
    </AppBar>
  )
}

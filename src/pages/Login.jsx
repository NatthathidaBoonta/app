import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardActions from '@mui/material/CardActions';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';




function Login() {
  return (
    <div className='p-4 mx-8 mt-16'>
    <Card sx={{ minWidth: 275 }}>
      <CardHeader
        title="เข้าสู่ระบบ"
      />
      
      <form aria-label="login-form" className='p-4 space-y-4'>
        <div className='p-4 space-y-4'>
        <TextField id="outlined-basic" label="Email" variant="outlined" />
        </div>
        <div className='p-4 space-y-4'>
          <TextField id="outlined-basic" label="Password" variant="outlined" />
        </div>
        <div className=''>
        <CardActions>
          <FormControlLabel className='text-xs-gray-500' control={<Checkbox defaultChecked />} label="Remember me" />
          <Button className='text-xs-gray-500' size="small">Forgot Password ?</Button>
        </CardActions>
        </div>
        <div>
          <Button variant="contained">Login</Button>
        </div>
      </form>
    </Card></div>
  )
}

export default Login
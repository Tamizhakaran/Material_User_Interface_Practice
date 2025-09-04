import { Button, Stack } from '@mui/material'
import React from 'react'

function Demo() {
  return (
    <div>
      <h1>Material UI components</h1>
      {/* Sample Buttons */}
      <Button variant='text'>Submit</Button>
      <Button variant='contained'>Submit</Button>
      <Button variant='outlined'>Submit</Button>

      {/* Disabled Button */}
      <Button variant='contained' disabled>Submit</Button>

      {/* Link Button */}
      <Button variant='contained' href='#contact_us'>contact</Button>

      {/* Button Alert */}
      <Button variant='outlined' onClick={()=>{alert('Welcome to MUI');}}>Submit</Button>
      <br/>
      <hr/>
      {/* Button Color */}
      <Button variant='contained' color='primary'>Submit</Button>
      <Button variant='contained' color='secondary'>Submit</Button>
      <Button variant='contained' color='error'>Submit</Button>
      <Button variant='contained' color='info'>Submit</Button>
      <Button variant='contained' color='success'>Submit</Button>
      <Button variant='contained' color='warning'>Submit</Button>

      <br/>
      <hr/>
      {/* Button Size */}
      <Button variant='contained' size='small' color='success'>Submit</Button>
      <Button variant='contained' size='medium' color='success'>Submit</Button>
      <Button variant='contained' size='large' color='success'>Submit</Button>

      <br/>
      <hr/>

      <Stack direction="row">
        <Button variant='contained' size='small' color='success'>Submit</Button>
        <Button variant='contained' size='medium' color='success'>Submit</Button>
        <Button variant='contained' size='large' color='success'>Submit</Button>
      </Stack>
      <br/>
      <Stack direction="column">
        <Button variant='contained' size='small' color='success'>Submit</Button>
        <Button variant='contained' size='medium' color='success'>Submit</Button>
        <Button variant='contained' size='large' color='success'>Submit</Button>
      </Stack>
      <br/>
      <hr/>




    </div>
  )
}

export default Demo

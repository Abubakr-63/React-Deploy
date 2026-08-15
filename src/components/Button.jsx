import React from 'react';
import { Button, IconButton, Box } from '@mui/material';

export default function HeaderAuthButtons({title, height, bg}) {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px', 
        padding: '20px' 
      }}
    >
      <Button
        variant="outlined"
        sx={{
          width: '229px',
          height: {height} || '40px',
          backgroundColor:'#ff7a1a',
          border:'none',
          background : `${bg}`,
          boxShadow : '0px 0px 10px 10px #210A01',
          color: '#ffffff',
          borderRadius: '20px', 
          textTransform: 'none',
          fontFamily: 'inherit',
          fontSize: '16px',
          fontWeight: 500,
        //   boxShadow: 'none',
          '&:hover': {
            backgroundColor: '#e66910',
            boxShadow: 'none',
          },
        }}
      >
        {title}
      </Button>
    </Box>
  );
}

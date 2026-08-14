import * as React from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { DarkMode, LightMode } from '@mui/icons-material';

export default function ColorToggleButton() {
  const [alignment, setAlignment] = React.useState('web');

  const handleChange = (event, newAlignment) => {
    setAlignment(newAlignment);
  };

  return (
    <ToggleButtonGroup
      color="primary"
      value={alignment}
      exclusive
      onChange={handleChange}
      aria-label="Platform"
    >
      <ToggleButton style={{display : 'flex', gap : '10px', height : '40px', margin : 'auto'}} value="Light"><LightMode/> Light</ToggleButton>
      <ToggleButton style={{display : 'flex', gap : '10px', height : '40px', margin : 'auto'}} value="Dark">Dark <DarkMode/></ToggleButton>
    </ToggleButtonGroup>
  );
}

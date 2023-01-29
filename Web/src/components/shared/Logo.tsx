import { Button } from "@mui/material";
import React from "react";
import { Link as RouterLink } from 'react-router-dom'
import { logoName } from "../../constants";

function Logo() {
  console.log('Logo rendering')

  return (
          <Button
          component={RouterLink}
          to={'/'}
          sx={{
            mr: 2,
            ml: 2,
            display: { xs: 'flex', md: 'flex' },
            color: 'inherit',
          }}
        >
          {logoName}
        </Button>
  )
}

export default React.memo(Logo)
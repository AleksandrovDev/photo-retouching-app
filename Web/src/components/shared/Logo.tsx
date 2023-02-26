import { Button } from "@mui/material";
import React from "react";
import { Link as RouterLink } from 'react-router-dom'
import { LOGO_NAME } from "../../constants";

interface LogoProps {
  color?: string;
}

function Logo(props: LogoProps) {
  const {color = 'inherit'} = props;
  console.log('Logo rendering')

  return (
          <Button
          component={RouterLink}
          to={'/'}
          sx={{
            mr: 2,
            ml: 2,
            display: { xs: 'flex', md: 'flex' },
            color,
            textAlign: 'center'
          }}
        >
          {LOGO_NAME}
        </Button>
  )
}

export default React.memo(Logo)
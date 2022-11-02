import { Button, Link, Typography } from "@mui/material";
import React from "react";
import { Link as RouterLink } from 'react-router-dom'

export function Logo() {
  const logoName = 'ALEKSANDROVA RETOUCH'
  return (
          <Button
          component={RouterLink}
          to={'/'}
          sx={{
            mr: 2,
            display: { xs: 'flex', md: 'flex' },
            color: 'inherit',
          }}
        >
          {logoName}
        </Button>
  )
}
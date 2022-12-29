import { Box, Button, Typography } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import React from 'react';

enum ACTIONS {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
}

export function AdminPage(props) {
  const [loading, setLoading] = React.useState(true);
  const [entity, setEntity] = React.useState(null);

  // 1. Display table with photos

	// ability to create new category
  // add autocomplete to choose current entity

  // add storage for entityTypes

  // add table for displaying entities and columns with data
  function onClickHandler(e, type) {
    console.log(e.target.value, type);
    fetch('http://localhost:9000/categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: 'New category!',
      })
    }).then((res) => res.json()).then((data) => console.log(data));
  }


	return (
		<>
			<Button
				variant='outlined'
				color='secondary'
        onClick={(e) => onClickHandler(e, 'category')}
        sx={{backgroundColor: 'yellow'}}
			>
				<Typography
					variant='body1'
					color={'black'}
				>
					{ACTIONS.CREATE}
				</Typography>
			</Button>
      <Box sx={{ height: 400, width: '100%' }}>
      <DataGrid sx={{
        color: 'Black',
        backgroundColor: 'black'
      }}
      columns={[{
        field: 'id',
        headerName: 'ID',
        width: 100,
      },
        {
        field: 'test',
        headerName: 'TEST',
        width: 150,
      }]}
      rows={[{
        id: 1,
        test: 'aqweqweqeqweq',
      },
      {
        id: 2,
        test: 'aqweqweqeqweq',
      }]}/>
      </Box>
      
		</>
	);
}

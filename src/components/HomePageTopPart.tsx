import React from 'react';
import TopMenu from './TopMenu';
import photo from '../IMG_0337.jpg';

export function HomePageTopPart() {
  return (
    <div>
      <div style={{filter: 'brightness(80%)'}}><img src={photo} width='100%'></img></div>
      <TopMenu/>
    </div>
  )
}
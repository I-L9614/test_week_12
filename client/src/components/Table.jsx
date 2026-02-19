import React from 'react'
import TableHeader from './TableHeader'
import data from '../../utils/getData.js'
import TerroristRow from './TerroristRow.jsx'


function Table() {

 
  return (
    <table>
      <tr>

      <TableHeader />
      </tr>
      <tr>
        {data.map((item) => TerroristRow (item))}
      </tr>

    </table>
  )
}

export default Table
import React from 'react'




function TerroristRow(props) {
  return (
    <tr>
        <td>{props.eventid}</td>
        <td>{props.year}</td>
        <td>{props.country}</td>
        <td>{props.region}</td>
        <td>{props.city}</td>
        <td>{props.summary}</td>
        <td>{props.attacktype}</td>
        <td>{props.targtype}</td>
        <td>{props.targsubtype}</td>
        <td>{props.corp}</td>
        <td>{props.target}</td>
        <td>{props.motive}</td>
        <td>{props.one}</td>
    </tr>
  )
}

export default TerroristRow
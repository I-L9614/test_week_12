import csv from 'async-csv'
import { error } from 'console';
import fs from 'fs/promises'

export async function getData (req,res,next){    
  const csvString = await fs.readFile('./data/terrorData.csv', 'utf-8');
  const objectsArray = []

  const rows = await csv.parse(csvString);
  const respons = rows.slice(0,51)
  if (!respons) next(error)
  for (let i = 0; i < respons.length; i++){
    const object = {
    eventid: respons[i][0],
    year:respons[i][1],
    country:respons[i][2],      
    region:respons[i][3],
    city:respons[i][4],             
    summary:respons[i][5],
    attacktype:respons[i][6],  
    targtype:respons[i][7],
    targsubtype:respons[i][8], 
    corp:respons[i][9],
    target:respons[i][10],          
    motive: respons[i][11],
    one:respons[i][12],                
     two:respons[i][13]
    }
    objectsArray.push(object)
  }
  res.status(200).json(objectsArray)

};


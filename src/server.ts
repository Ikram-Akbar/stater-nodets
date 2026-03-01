
import express, { Application, Request, Response } from 'express'
import server_config from './config';
const app:Application = express()
const port  = server_config.port;

//middleware : 
app.use(express.json());

app.get('/', (req:Request, res:Response) => {
  res.send('Hello World!')
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

import express from 'express'
import { getData} from '../utils/getData.js'

const router = express.Router()

router.route('/terrorists').
    get(getData)



export default router
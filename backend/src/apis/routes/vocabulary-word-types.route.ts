import { Router } from 'express'
import * as ctrl from '../controllers/word-types.controller'

export const nested = Router({ mergeParams: true })

nested.get('/', ctrl.list)
nested.post('/', ctrl.create)
nested.delete('/:id', ctrl.remove)

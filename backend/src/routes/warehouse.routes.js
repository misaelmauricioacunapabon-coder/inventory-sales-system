import * as service from '../services/warehouse.service.js';
import { crudController } from '../controllers/crud.controller.js';
import { warehouseSchema } from '../schemas/index.js';
import { crudRouter } from './crud.routes.js';

export const warehouseRouter = crudRouter(crudController(service, warehouseSchema));

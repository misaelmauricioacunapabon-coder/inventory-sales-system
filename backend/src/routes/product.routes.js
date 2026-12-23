import * as service from '../services/product.service.js';
import { crudController } from '../controllers/crud.controller.js';
import { idSchema, productSchema } from '../schemas/index.js';
import { uploadImage } from '../middlewares/upload.js';
import { crudRouter } from './crud.routes.js';

export const productRouter = crudRouter(crudController(service, productSchema));

productRouter.post('/:id/image', uploadImage, async (req, res) => {
  res.json(await service.setImage(idSchema.parse(req.params.id), req.file));
});

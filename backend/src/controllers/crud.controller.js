import { idSchema } from '../schemas/index.js';

// Los dos recursos comparten el mismo CRUD
export function crudController(service, schema) {
  return {
    list: async (req, res) => res.json(await service.list()),
    get: async (req, res) => res.json(await service.get(idSchema.parse(req.params.id))),
    create: async (req, res) => res.status(201).json(await service.create(schema.parse(req.body))),
    update: async (req, res) => res.json(
      await service.update(idSchema.parse(req.params.id), schema.parse(req.body))),
    remove: async (req, res) => {
      await service.deactivate(idSchema.parse(req.params.id));
      res.status(204).end();
    },
  };
}

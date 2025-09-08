

import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { HttpException, HttpStatus } from '@nestjs/common';

describe('NotebooksController', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        {
          provide: NotebooksService,
          useValue: {
            findAll: jest.fn(),
            create: jest.fn(),
            find: jest.fn(),
            save: jest.fn(),
          },
        },
      ],
    }).compile();
    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {

    it('should return a list of notebooks', async () => {
      const notebooks = [{ id: 1, title: 'Test Notebook' }];
      (service.findAll as jest.Mock).mockResolvedValue(notebooks);
      expect(await controller.findAll()).toEqual(notebooks);
    });

    it('should handle error', async () => {
      const error = new Error('Test error');
      (service.findAll as jest.Mock).mockRejectedValue(error);
      await expect(controller.findAll()).rejects.toThrow(
        new HttpException('Error retrieving notebooks', HttpStatus.INTERNAL_SERVER_ERROR),
      );
    });

  });

  describe('create', () => {

    it('should create a new notebook', async () => {
      const createNotebookDto = { title: 'Test Notebook', content: 'Contenido del notebook' };
      const notebook = { id: 1, title: 'Test Notebook' };
      (service.create as jest.Mock).mockResolvedValue(notebook);
      expect(await controller.create(createNotebookDto)).toEqual(notebook);
    });

    it('should handle error', async () => {
      const createNotebookDto = { title: 'Test Notebook', content: 'Contenido del notebook' };
      const error = new Error('Test error');
      (service.create as jest.Mock).mockRejectedValue(error);
      await expect(controller.create(createNotebookDto)).rejects.toThrow(
        new HttpException('Error creating notebook', HttpStatus.BAD_REQUEST),
      );
    });

  });
  
});
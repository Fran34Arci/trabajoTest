/*
import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksService } from './notebooks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Notebook } from './entities/notebook.entity';

describe('NotebooksService', () => {
  let service: NotebooksService;
  let notebookRepository;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotebooksService,
        {
          provide: getRepositoryToken(Notebook),
          useValue: {
            find: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    }).compile();
    service = module.get<NotebooksService>(NotebooksService);
    notebookRepository = module.get(getRepositoryToken(Notebook));
  });

  describe('findOne', () => {
    it('should return a notebook', async () => {
      const notebook = { id: 1, title: 'Test Notebook' };
      notebookRepository.findOneBy.mockResolvedValue(notebook);
      expect(await service.findOne(1)).toEqual(notebook);
    });
    it('should handle error', async () => {
      const error = new Error('Test error');
      notebookRepository.findOneBy.mockRejectedValue(error);
      await expect(service.findOne(1)).rejects.toThrow(error);
    });
  });
  describe('update', () => {
    it('should update a notebook', async () => {
      const notebook = { id: 1, title: 'Test Notebook' };
      const updateNotebookDto = { title: 'Updated Notebook' };
      notebookRepository.findOneBy.mockResolvedValue(notebook);
      notebookRepository.save.mockResolvedValue({ ...notebook, ...updateNotebookDto });
      expect(await service.update(1, updateNotebookDto)).toEqual({ ...notebook, ...updateNotebookDto });
    });
    it('should handle error', async () => {
      const error = new Error('Test error');
      notebookRepository.findOneBy.mockRejectedValue(error);
      await expect(service.update(1, {})).rejects.toThrow(error);
    });
  });
  describe('delete', () => {
    it('should delete a notebook', async () => {
      notebookRepository.delete.mockResolvedValue({ affected: 1 });
      expect(await service.delete(1)).toBeUndefined();
    });
    it('should handle error', async () => {
      const error = new Error('Test error');
      notebookRepository.delete.mockRejectedValue(error);
      await expect(service.delete(1)).rejects.toThrow(error);
    });
  });
});
*/

import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksService } from './notebooks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Notebook } from './entities/notebook.entity';
describe('NotebooksService', () => {
  let service: NotebooksService;
  let notebookRepository;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotebooksService,
        {
          provide: getRepositoryToken(Notebook),
          useValue: {
            find: jest.fn(),
            findOneBy: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    }).compile();
    service = module.get<NotebooksService>(NotebooksService);
    notebookRepository = module.get(getRepositoryToken(Notebook));
  });
  describe('findOne', () => {
    it('should return a notebook', async () => {
      const notebook = { id: 1, title: 'Test Notebook' };
      (notebookRepository.findOneBy as jest.Mock).mockResolvedValue(notebook);
      expect(await service.findOne(1)).toEqual(notebook);
    });
    it('should handle error', async () => {
      const error = new Error('Test error');
      (notebookRepository.findOneBy as jest.Mock).mockRejectedValue(error);
      await expect(service.findOne(1)).rejects.toThrow(error);
    });
  });
  describe('update', () => {
    it('should update a notebook', async () => {
      const notebook = { id: 1, title: 'Test Notebook' };
      const updateNotebookDto = { title: 'Updated Notebook' };
      (notebookRepository.findOneBy as jest.Mock).mockResolvedValue(notebook);
      (notebookRepository.save as jest.Mock).mockResolvedValue({ ...notebook, ...updateNotebookDto });
      expect(await service.update(1, updateNotebookDto)).toEqual({ ...notebook, ...updateNotebookDto });
    });
    it('should handle error', async () => {
      const error = new Error('Test error');
      (notebookRepository.findOneBy as jest.Mock).mockRejectedValue(error);
      await expect(service.update(1, {})).rejects.toThrow(error);
    });
  });
  describe('delete', () => {
    it('should delete a notebook', async () => {
      (notebookRepository.delete as jest.Mock).mockResolvedValue({ affected: 1 });
      expect(await service.delete(1)).toBeUndefined();
    });
    it('should handle error', async () => {
      const error = new Error('Test error');
      (notebookRepository.delete as jest.Mock).mockRejectedValue(error);
      await expect(service.delete(1)).rejects.toThrow(error);
    });
  });
});
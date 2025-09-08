// notebooks.service.ts
/*
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notebook } from './entities/notebook.entity';
import { CreateNotebookDto } from './dto/create-notebook.dto';

@Injectable()
export class NotebooksService {
  constructor(
    @InjectRepository(Notebook)
    private readonly notebookRepo: Repository<Notebook>,
  ) {}

  async findAll(): Promise<Notebook[]> {
    return this.notebookRepo.find();
  }

  async create(dto: CreateNotebookDto): Promise<Notebook> {
    const notebook = this.notebookRepo.create(dto);
    return this.notebookRepo.save(notebook);
  }
}
*/

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notebook } from './entities/notebook.entity';
import { CreateNotebookDto } from './dto/create-notebook.dto';
import { UpdateNotebookDto } from './dto/update-notebook.dto';
@Injectable()
export class NotebooksService {
  constructor(
    @InjectRepository(Notebook)
    private readonly notebookRepo: Repository<Notebook>,
  ) {}
  async findAll(): Promise<Notebook[]> {
    return this.notebookRepo.find();
  }
  

async findOne(id: number): Promise<Notebook | null> {
  return this.notebookRepo.findOneBy({ id });
}

  async create(dto: CreateNotebookDto): Promise<Notebook> {
    const notebook = this.notebookRepo.create(dto);
    return this.notebookRepo.save(notebook);
  }
  async update(id: number, dto: UpdateNotebookDto): Promise<Notebook> {
    const notebook = await this.findOne(id);
    if (!notebook) {
      throw new Error(`Notebook with ID ${id} not found`);
    }
    Object.assign(notebook, dto);
    return this.notebookRepo.save(notebook);
  }
  async delete(id: number): Promise<void> {
    await this.notebookRepo.delete(id);
  }
}
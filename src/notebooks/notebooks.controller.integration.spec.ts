import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Notebook } from './entities/notebook.entity';

describe('NotebooksController (integration)', () => {
  let controller: NotebooksController;
  let service: NotebooksService;
  let module: TestingModule;
  beforeEach(async () => {

    module = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          entities: [Notebook],
          synchronize: true,
        }),
        TypeOrmModule.forFeature([Notebook]),
      ],
      controllers: [NotebooksController],
      providers: [NotebooksService],
    }).compile();
    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  afterEach(async () => {
    await module.close();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return a list of notebooks', async () => {
      const notebook = await service.create({   title: 'Test Notebook', 
  content: 'Contenido del notebook'  });
      const notebooks = await controller.findAll();
      expect(notebooks).toEqual([notebook]);
    });
  });

  describe('create', () => {
    it('should create a new notebook', async () => {
      const createNotebookDto = {   title: 'Test Notebook', 
  content: 'Contenido del notebook' };
      const notebook = await controller.create(createNotebookDto);
      expect(notebook).toBeDefined();
      expect(notebook.title).toBe(createNotebookDto.title);
    });
  });
  
});
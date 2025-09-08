import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../app.module';
describe('NotebooksController (e2e)', () => {
  let app: INestApplication;
  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    await app.init();
  });
  afterAll(async () => {
    await app.close();
  });
  it('/notebooks (GET)', () => {
    return request(app.getHttpServer())
      .get('/notebooks')
      .expect(200)
      .expect([]);
  });
  it('/notebooks (POST)', () => {
    return request(app.getHttpServer())
      .post('/notebooks')
      .send({ title: 'Test Notebook' })
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('id');
        expect(res.body).toHaveProperty('title', 'Test Notebook');
      });
  });
  it('/notebooks (GET) after creating a notebook', async () => {
    await request(app.getHttpServer())
      .post('/notebooks')
      .send({ title: 'Test Notebook' });
    return request(app.getHttpServer())
      .get('/notebooks')
      .expect(200)
      .expect((res) => {
        expect(res.body).toHaveLength(1);
        expect(res.body[0]).toHaveProperty('title', 'Test Notebook');
      });
  });
});
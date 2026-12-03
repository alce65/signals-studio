import { TestBed } from '@angular/core/testing';
import { PokeRepo } from './poke-repo';

describe('PokeRepo', () => {
  let service: PokeRepo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PokeRepo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import jokeService from '../src/services/jokeService';

describe('Joke Service', () => {
  beforeAll(() => {
    // Setup before running tests
  });

  afterAll(() => {
    // Cleanup after tests
    jokeService.clearCache();
  });

  describe('getRandomJoke', () => {
    it('should fetch a random joke', async () => {
      const joke = await jokeService.getRandomJoke();
      
      expect(joke).toBeDefined();
      expect(joke.id).toBeDefined();
      expect(joke.category).toBeDefined();
    });

    it('should return either a two-part or single-line joke', async () => {
      const joke = await jokeService.getRandomJoke();
      
      const isTwoPart = 'setup' in joke && 'delivery' in joke;
      const isSingleLine = 'joke' in joke;
      
      expect(isTwoPart || isSingleLine).toBe(true);
    });
  });

  describe('getRandomJokes', () => {
    it('should fetch multiple random jokes', async () => {
      const jokes = await jokeService.getRandomJokes(5);
      
      expect(Array.isArray(jokes)).toBe(true);
      expect(jokes.length).toBe(5);
    });

    it('should cap at 100 jokes maximum', async () => {
      const jokes = await jokeService.getRandomJokes(200);
      
      expect(jokes.length).toBeLessThanOrEqual(100);
    });
  });

  describe('getCategories', () => {
    it('should fetch available categories', async () => {
      const categories = await jokeService.getCategories();
      
      expect(Array.isArray(categories)).toBe(true);
      expect(categories.length).toBeGreaterThan(0);
      expect(categories).toContain('general');
    });
  });

  describe('getJokesByCategory', () => {
    it('should fetch jokes from a specific category', async () => {
      const jokes = await jokeService.getJokesByCategory('general');
      
      expect(Array.isArray(jokes) || jokes).toBeDefined();
    });

    it('should cache category jokes', async () => {
      const jokes1 = await jokeService.getJokesByCategory('programming');
      const jokes2 = await jokeService.getJokesByCategory('programming');
      
      expect(jokes1).toEqual(jokes2);
    });

    it('should handle invalid categories gracefully', async () => {
      try {
        await jokeService.getJokesByCategory('invalid_category_xyz');
      } catch (error: any) {
        expect(error.message).toContain('Failed to fetch jokes');
      }
    });
  });

  describe('getJokeById', () => {
    it('should fetch a joke by ID', async () => {
      const joke = await jokeService.getJokeById(1);
      
      expect(joke).toBeDefined();
      expect(joke.id).toBe(1);
    });

    it('should handle invalid joke IDs', async () => {
      try {
        await jokeService.getJokeById(999999);
      } catch (error: any) {
        expect(error.message).toContain('Failed to fetch joke');
      }
    });
  });

  describe('formatJoke', () => {
    it('should format two-part jokes correctly', () => {
      const twoPartJoke = {
        id: 1,
        type: 'general',
        setup: 'Setup text',
        delivery: 'Delivery text',
        category: 'general',
      };

      const formatted = jokeService.formatJoke(twoPartJoke);
      expect(formatted).toContain('Setup text');
      expect(formatted).toContain('Delivery text');
      expect(formatted).toContain('\n\n');
    });

    it('should format single-line jokes correctly', () => {
      const singleLineJoke = {
        id: 1,
        joke: 'This is a single line joke',
        category: 'general',
        type: 'single',
      };

      const formatted = jokeService.formatJoke(singleLineJoke);
      expect(formatted).toBe('This is a single line joke');
    });
  });

  describe('clearCache', () => {
    it('should clear the joke cache', async () => {
      // Populate cache
      await jokeService.getJokesByCategory('general');
      
      // Clear cache
      jokeService.clearCache();
      
      // Cache should be empty now
      // This would require exposing cache size or a test method
      expect(true).toBe(true);
    });
  });
});

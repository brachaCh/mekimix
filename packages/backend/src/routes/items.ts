import { Router } from 'express';
import { Item, ItemsResponse } from '@mekimix/shared';
import { databaseService } from '../services/database';

const router = Router();

type ItemResponse = {
  success: boolean;
  data?: Item;
  error?: string;
};

const mockItems: Item[] = [
  {
    id: '1',
    name: 'Laptop',
    type: 'Electronics',
    amount: 1200
  },
  {
    id: '2',
    name: 'Coffee Beans',
    type: 'Food',
    amount: 25
  },
  {
    id: '3',
    name: 'Office Chair',
    type: 'Furniture',
    amount: 350
  },
  {
    id: '4',
    name: 'Notebook',
    type: 'Stationery',
    amount: 15
  }
];

const useDatabase = false;

router.get('/', async (req, res) => {
  try {
    let items: Item[];

    if (useDatabase) {
      items = await databaseService.getAllItems();
    } else {
      console.log('Using mock data - database not configured for items');
      items = mockItems;
    }

    const response: ItemsResponse = {
      success: true,
      data: items
    };
    res.json(response);
  } catch (error) {
    console.error('Error fetching items:', error);

    const response: ItemsResponse = {
      success: true,
      data: mockItems
    };
    res.json(response);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let item: Item | null = null;

    if (useDatabase) {
      item = await databaseService.getItemById(id);
    } else {
      console.log('Using mock data - database not configured for items');
      item = mockItems.find(item => item.id === id) || null;
    }

    if (!item) {
      const response: ItemResponse = {
        success: false,
        error: 'Item not found'
      };
      return res.status(404).json(response);
    }

    const response: ItemResponse = {
      success: true,
      data: item
    };
    res.json(response);
  } catch (error) {
    console.error('Error fetching item:', error);

    const item = mockItems.find(item => item.id === req.params.id);
    if (!item) {
      const response: ItemResponse = {
        success: false,
        error: 'Item not found'
      };
      return res.status(404).json(response);
    }

    const response: ItemResponse = {
      success: true,
      data: item
    };
    res.json(response);
  }
});

export default router;

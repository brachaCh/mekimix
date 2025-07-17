// import { Router } from 'express';
// import { getPdfDataController } from '../controllers/PDFController';

// const router = Router();

// router.get('/pdf-data', getPdfDataController);

// export default router;





import { Router } from 'express';
import { getPdfDataController } from '../controllers/PDFController';

const router: Router = Router();

router.get('/pdf-data', getPdfDataController);

export default router;
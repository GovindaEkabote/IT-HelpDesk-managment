import express from 'express'
import auth from './auth-routes.js'
// import user from './user-routes.js'
import department from './department-routes.js'
// import ticket from './ticket-routes.js'
// import services from './service-routes.js'
// import accessRequests from './access-routes.js'
// import accessGrants from './access-grants-routes.js'
// import ticketApprovals from './ticket-approvals-routes.js'
// import dashboard from './dashboard-routes.js'

const router = express.Router();


router.use('/auth', auth);
// router.use('/users', user);
router.use('/departments', department);
// router.use('/tickets', ticket);
// router.use('/services', services);
// router.use('/access-requests', accessRequests);
// router.use('/access-grants', accessGrants);
// router.use('/ticket-approvals', ticketApprovals);
// router.use('/dashboard', dashboard);


export default router;
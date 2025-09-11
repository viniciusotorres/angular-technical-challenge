const jsonServer = require('json-server');
const auth = require('json-server-auth');

const server = jsonServer.create();
const router = jsonServer.router('mock-api/db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(auth);

server.use((req, res, next) => {
  const isUserVerification = req.path === '/users' &&
    req.method === 'GET' &&
    req.query.email &&
    req.query.password;


  const isAuthEndpoint = req.path === '/auth' && req.method === 'GET';


  const isStandardAuth = req.path === '/login' || req.path === '/register';

  if (isUserVerification || isAuthEndpoint || isStandardAuth) {
    console.log('✅ Rota pública permitida:', req.method, req.path);
    return next();
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    console.log('❌ Acesso negado (token necessário):', req.method, req.path);
    return res.status(401).json({ error: 'Acesso não autorizado. Token necessário.' });
  }

  console.log('✅ Acesso autorizado com token para:', req.method, req.path);
  next();
});

server.use(router);

server.listen(3000, () => {
  console.log('JSON Server está rodando na porta 3000');
});

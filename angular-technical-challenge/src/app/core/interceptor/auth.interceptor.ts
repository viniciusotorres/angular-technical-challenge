import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('🔄 Interceptor executado para:', req.url);

  const getTokenFromCookies = (): string | null => {
    const match = document.cookie.match(new RegExp('(^| )token=([^;]+)'));
    return match ? decodeURIComponent(match[2]) : null;
  };

  const token = getTokenFromCookies();
  console.log('🍪 Token dos cookies:', token ? 'Encontrado' : 'Não encontrado');

  if (token) {
    console.log('✅ Adicionando header Authorization');
    const cloned = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    return next(cloned);
  }

  console.log('❌ Requisição sem token');
  return next(req);
};

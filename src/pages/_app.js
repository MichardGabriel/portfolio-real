import '../../styles/globals.css';
import Layout from '../../components/Layout';
import Transition from '../../components/Transition';

import { useRouter } from 'next/router';
import { AnimatePresence, motion } from 'framer-motion';

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  // Détecte si la route est dynamique (ex: /posts/[id], /user/[id])
  const isDynamicPage = /\[[^/]+\]/.test(router.pathname);

  return (
    <div className="h-screen">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={router.route}
          className={`h-full ${isDynamicPage ? 'overflow-y-auto' : 'overflow-hidden'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Transition />
          {isDynamicPage ? (
            <>
              <Component {...pageProps} />
              
            </>
          ) : (
            <Layout>
              <Component {...pageProps} />
            </Layout>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default MyApp;

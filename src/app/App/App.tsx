import classNames from 'classnames';
import styles from './App.module.scss';
import useBox from '@/lib/hooks/useBox';
import Sidebar from '@/components/Sidebar';
import useRender from '@/lib/hooks/useRender';
import useLights from '@/lib/hooks/useLights';
import useResize from '@/lib/hooks/useResize';
import Button from '@/components/common/Button';
import React, { RefObject, useState } from 'react';
import MenuIcon from '@/components/Icons/MenuIcon';
import useAnimation from '@/lib/hooks/useAnimation';
import useIsDesktop from '@/lib/hooks/useIsDesktop';
import useBackground from '@/lib/hooks/useBackground';
import { useThree } from '@/lib/context/ThreeContext';
import LoadingOverlay from '@/components/common/LoadingOverlay';
import useHillSizeAutoUpdate from '@/lib/hooks/useHillSizeAutoUpdate';
import LandscapePhoneMessage from '@/components/LandscapePhoneMessage';

export default function App({
  canvasRef
}: {
  canvasRef: RefObject<HTMLCanvasElement>
}) {
  //the loading overlay is displayed on top of scene until all objects in scene have been drawn.
  const { isFirstRenderComplete } = useThree();
  useResize();
  const render = useRender();
  useAnimation(render);

  useHillSizeAutoUpdate();
  useBox();
  useLights();
  useBackground();

  const isDesktop = useIsDesktop();
  const [showSidebar, setShowSidebar] = useState(isDesktop);

  const openSidebarButtonClasses = classNames(
    styles.openSidebarButton,
    {
      [styles.openSidebarButtonHide]: showSidebar
    }
  )

  return (
    <div className={styles.app}>
      <LandscapePhoneMessage />
      <canvas className={styles.canvas} ref={canvasRef} />

      {
        !isFirstRenderComplete && <LoadingOverlay />
      }

      <aside className={styles.side}>
        <Button
          variant='outlined'
          color='light'
          onClick={() => setShowSidebar(true)}
          className={openSidebarButtonClasses}
        >
          <MenuIcon />
        </Button>

        <Sidebar
          show={showSidebar}
          onClose={() => setShowSidebar(false)}
        />
      </aside>
    </div>
  )
}
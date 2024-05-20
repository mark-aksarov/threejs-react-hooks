import classNames from 'classnames';
import React, { useState } from 'react';
import useBox from '@/lib/hooks/useBox';
import styles from './AppMain.module.scss';
import Sidebar from '@/components/Sidebar';
import useLights from '@/lib/hooks/useLights';
import Button from '@/components/common/Button';
import MenuIcon from '@/components/Icons/MenuIcon';
import useIsDesktop from '@/lib/hooks/useIsDesktop';
import useBackground from '@/lib/hooks/useBackground';
import { useThree } from '@/lib/context/ThreeContext';
import useResizeWindow from '@/lib/hooks/useResizeWindow';
import LoadingOverlay from '@/components/common/LoadingOverlay';
import useHillSizeAutoUpdate from '@/lib/hooks/useHillSizeAutoUpdate';

export default function AppMain() {
  //the loading overlay is displayed on top of scene until all objects in scene have been drawn.
  const { isFirstRenderComplete } = useThree();
  useResizeWindow();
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
    <>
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
    </>
  )
}
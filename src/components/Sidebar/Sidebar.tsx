import React from 'react';
import styles from './Sidebar.module.scss';
import CloseIcon from '../Icons/CloseIcon';
import Button from '@/components/common/Button';
import { useThree } from '@/lib/context/ThreeContext';
import Accordion from '@/components/common/Accordion';
import { CSSTransition } from 'react-transition-group';
import GithubIcon from '@/components/Icons/GithubIcon';
import BoxSizeAccordionItem from '../BoxSizeAccordionItem';
import HillSizeAccordionItem from '../HillSizeAccordionItem';
import AtomSizeAccordionItem from '../AtomSizeAccordionItem';
import RoughnessAccordionItem from '../RoughnessAccordionItem';
import MetalnessAccordionItem from '../MetalnessAccordionItem';
import ClearcoatAccordionItem from '../ClearcoatAccordionItem';
import HillHeightAccordionItem from '../HillHeightAccordionItem';
import BloomRadiusAccordionItem from '../BloomRadiusAccordionItem';
import { useBoxParamsDispatch } from '@/lib/context/BoxParamsContext';
import BloomStrengthAccordionItem from '../BloomStrengthAccordionItem';
import BloomThresholdAccordionItem from '../BloomThresholdAccordionItem';
import ClearcoatRoughnessAccordionItem from '../ClearcoatRoughnessAccordionItem';
import { useBloomParamsDispatch } from '@/lib/context/BloomParamsContext';

interface SidebarProps {
  show: boolean,
  onClose: () => void
}

export default function Sidebar({ show, onClose }: SidebarProps) {
  const boxParamsDispatch = useBoxParamsDispatch();
  const bloomParamsDispatch = useBloomParamsDispatch();

  const reset = () => {
    boxParamsDispatch({ type: "reset" });
    bloomParamsDispatch({ type: "reset" });
  }

  return (
    <CSSTransition
      in={show}
      timeout={300}
      classNames="sidebar"
      mountOnEnter
      unmountOnExit
    >
      <div
        aria-modal={true}
        role='dialog'
        className={styles.sidebar}
      >
        <div className={styles.header}>
          <h1 className={styles.heading}>
            react three boilerplate
          </h1>
          <Button
            variant='outlined'
            color='light'
            className={styles.closeButton}
            onClick={onClose}
          >
            <CloseIcon />
          </Button>
        </div>

        <div className={styles.body}>
          <Button
            variant='outlined'
            color='light'
            className={styles.githubButton}
          >
            <GithubIcon />
            github
          </Button>

          <hr className={styles.hr} />

          <Accordion>
            <BloomStrengthAccordionItem />
            <BloomThresholdAccordionItem />
            <BloomRadiusAccordionItem />
            <RoughnessAccordionItem />
            <MetalnessAccordionItem />
            <ClearcoatAccordionItem />
            <ClearcoatRoughnessAccordionItem />
            <BoxSizeAccordionItem />
            <AtomSizeAccordionItem />
            <HillSizeAccordionItem />
            <HillHeightAccordionItem />
          </Accordion>

          <Button
            variant='outlined'
            color='light'
            className={styles.githubButton}
            onClick={reset}
          >
            reset
          </Button>
        </div>
      </div>
    </CSSTransition>
  )
}
import React from 'react';
import styles from './Sidebar.module.scss';
import CloseIcon from '../Icons/CloseIcon';
import Button from '@/components/common/Button';
import Accordion from '@/components/common/Accordion';
import { CSSTransition } from 'react-transition-group';
import GithubIcon from '@/components/Icons/GithubIcon';
import InputRange from '@/components/common/InputRange';
import FilledRect from '@/components/common/FilledRect';
import ToggleButton from '@/components/common/ToggleButton';
import AccordionBody from '@/components/common/AccordionBody';
import AccordionItem from '@/components/common/AccordionItem';
import ToggleButtonGroup from '@/components/common/ToggleButtonGroup';
import AccordionHeader from '@/components/common/AccordionHeader/AccordionHeader';

interface SidebarProps {
  show: boolean,
  onClose: () => void
}

export default function Sidebar({ show, onClose }: SidebarProps) {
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
            <AccordionItem id='roughness'>
              <AccordionHeader>
                roughness
              </AccordionHeader>
              <AccordionBody>
                <InputRange />
              </AccordionBody>
            </AccordionItem>

            <AccordionItem id='metalness'>
              <AccordionHeader>
                metalness
              </AccordionHeader>
              <AccordionBody>
                <InputRange />
              </AccordionBody>
            </AccordionItem>

            <AccordionItem id='opacity'>
              <AccordionHeader>
                opacity
              </AccordionHeader>
              <AccordionBody>
                <InputRange />
              </AccordionBody>
            </AccordionItem>

            <AccordionItem id='ior'>
              <AccordionHeader>
                ior
              </AccordionHeader>
              <AccordionBody>
                <InputRange />
              </AccordionBody>
            </AccordionItem>

            <AccordionItem id='iridescence'>
              <AccordionHeader>
                iridescence
              </AccordionHeader>
              <AccordionBody>
                <InputRange />
              </AccordionBody>
            </AccordionItem>

            <AccordionItem id='iridescenceIOR'>
              <AccordionHeader>
                iridescence IOR
              </AccordionHeader>
              <AccordionBody>
                <InputRange />
              </AccordionBody>
            </AccordionItem>

            <AccordionItem id='clearcoat'>
              <AccordionHeader>
                clearcoat
              </AccordionHeader>
              <AccordionBody>
                <InputRange />
              </AccordionBody>
            </AccordionItem>

            <AccordionItem id='color'>
              <AccordionHeader>
                color
              </AccordionHeader>
              <AccordionBody>
                <ToggleButtonGroup initialValue='a54fff'>
                  <ToggleButton value='a54fff' onClick={() => { }}>
                    <FilledRect backgroundColor='#a54fff' />
                  </ToggleButton>
                  <ToggleButton value='ff854d' onClick={() => { }}>
                    <FilledRect backgroundColor='#ff854d' />
                  </ToggleButton>
                  <ToggleButton value='yellow' onClick={() => { }}>
                    <FilledRect backgroundColor='#ffff00' />
                  </ToggleButton>
                  <ToggleButton value='red' onClick={() => { }}>
                    <FilledRect backgroundColor='#ff0000' />
                  </ToggleButton>
                  <ToggleButton value='blue' onClick={() => { }}>
                    <FilledRect backgroundColor='#0000ff' />
                  </ToggleButton>
                  <ToggleButton value='green' onClick={() => { }}>
                    <FilledRect backgroundColor='#00ff00' />
                  </ToggleButton>
                  <ToggleButton value='black' onClick={() => { }}>
                    <FilledRect backgroundColor='#000000' />
                  </ToggleButton>
                  <ToggleButton value='yellow' onClick={() => { }}>
                    <FilledRect backgroundColor='#ffff00' />
                  </ToggleButton>
                  <ToggleButton value='red' onClick={() => { }}>
                    <FilledRect backgroundColor='#ff0000' />
                  </ToggleButton>
                  <ToggleButton value='blue' onClick={() => { }}>
                    <FilledRect backgroundColor='#0000ff' />
                  </ToggleButton>
                  <ToggleButton value='green' onClick={() => { }}>
                    <FilledRect backgroundColor='#00ff00' />
                  </ToggleButton>
                </ToggleButtonGroup>
              </AccordionBody>
            </AccordionItem>

            <AccordionItem id='boxSize'>
              <AccordionHeader>
                box size
              </AccordionHeader>
              <AccordionBody>
                <InputRange />
              </AccordionBody>
            </AccordionItem>

            <AccordionItem id='atomSize'>
              <AccordionHeader>
                atom size
              </AccordionHeader>
              <AccordionBody>
                <InputRange />
              </AccordionBody>
            </AccordionItem>

            <AccordionItem id='hillSize'>
              <AccordionHeader>
                hill size
              </AccordionHeader>
              <AccordionBody>
                <InputRange />
              </AccordionBody>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </CSSTransition>
  )
}
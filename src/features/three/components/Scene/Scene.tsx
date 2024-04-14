import React from 'react';
import useBox from '../../hooks/useBox';
import styles from './Scene.module.scss';
import useLights from '../../hooks/useLights';
import useBackground from '../../hooks/useBackground';
import Accordion from '@/common/components/Accordion';
import useResizeWindow from '../../hooks/useResizeWindow';
import AccordionBody from '@/common/components/AccordionBody';
import AccordionItem from '@/common/components/AccordionItem';
import AccordionHeader from '@/common/components/AccordionHeader/AccordionHeader';

const Scene = () => {
  useBox();
  useLights();
  useBackground();
  useResizeWindow();

  return (
    <>
      <Accordion className={styles.accordion}>
        <AccordionItem id='1'>
          <AccordionHeader>
            Header1
          </AccordionHeader>
          <AccordionBody>
            Body1
          </AccordionBody>
        </AccordionItem>
        <AccordionItem id='2'>
          <AccordionHeader>
            Header2
          </AccordionHeader>
          <AccordionBody>
            Body2
          </AccordionBody>
        </AccordionItem>
      </Accordion>
    </>
  )
}

export default Scene;
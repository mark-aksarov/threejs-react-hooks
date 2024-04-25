import React from "react";
import PropTypes from 'prop-types';
import classNames from "classnames";
import styles from './Spinner.module.scss';

const Spinner = ({ className }) => {
  const classes = classNames(styles.spinner, className);

  return (
    <div className={styles.spinnerWrapper}>
      <div className={classes} />
    </div>
  )
}

Spinner.propTypes = {
  className: PropTypes.string
}

export default Spinner;
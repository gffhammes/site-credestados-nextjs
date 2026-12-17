import React, { useState } from 'react'
import SliderContent, { slides } from './SliderContent'
import Arrow from './Arrow'
import { useWindowWidth } from '../../../hooks/useWindowWidth'

/**
 * @function SliderHomeHeader
 */

export const SliderHomeHeader = () => {
  const windowWidth = useWindowWidth()

  const [state, setState] = useState({
    activeIndex: 0,
    translate: 0,
    transition: 0.45,
  })

  const nextSlide = () => {
    if (state.activeIndex === slides.length - 1) {
      setState({
        ...state,
        translate: 0,
        activeIndex: 0,
      })
    } else {
      setState({
        ...state,
        translate: (state.activeIndex + 1) * windowWidth,
        activeIndex: state.activeIndex + 1,
      })
    }
  }

  const prevSlide = () => {
    if (state.activeIndex === 0) {
      setState({
        ...state,
        translate: (slides.length - 1) * windowWidth,
        activeIndex: slides.length - 1,
      })
    } else {
      setState({
        ...state,
        translate: (state.activeIndex - 1) * windowWidth,
        activeIndex: state.activeIndex - 1,
      })
    }
  }

  return (
    <div className="slider-container">
      <Arrow direction="left" handleClick={prevSlide} />
      <SliderContent
        translate={state.translate}
        transition={state.transition}
        width={windowWidth * slides.length}
      />
      <Arrow direction="right" handleClick={nextSlide} />
    </div>
  )
}

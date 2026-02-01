import React from 'react'
import { useTranslation } from 'react-i18next'
import "./Footer.css"
import orqa from "./imgs3/orqa.png"
import oldi from "./imgs3/oldi.svg"

const Footer = () => {
    const { t } = useTranslation()

    return (
        <>
            <div className='figure'>
                <div className='container'>
                    <div className='figure__container'>
                        <ul className='figure__list'>
                            <li className='figure__item1'>
                                <img className='orqa__img' src={orqa} alt="" />
                                <img className='oldi__img' src={oldi} alt="" />
                            </li>

                            <li className='figure__item'>
                                <h1 className='figure__title'>
                                    {t("footerFigure.title")}
                                </h1>
                                <p className='figure__text'>
                                    {t("footerFigure.text")}
                                </p>
                                <button className='figure__btn'>
                                    {t("footerFigure.button")}
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className='footer'>
                <div className='container'>
                    <div className='footer__container'>
                        <ul className='footer__list'>
                            <li className='footer__item'>
                                <h1 className='footer__title'>Alivio</h1>

                                <a className='footer__link' href="#">
                                    {t("nav.why")}
                                </a><br />

                                <a className='footer__link' href="#">
                                    {t("nav.solutions")}
                                </a><br />

                                <a className='footer__link' href="#">
                                    {t("nav.community")}
                                </a><br />

                                <a className='footer__link' href="#">
                                    {t("nav.pricing")}
                                </a><br />
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer

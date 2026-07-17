import { LightningElement } from 'lwc';

import ALI_EXPRESS_LOGO from '@salesforce/resourceUrl/AliExpress_logo';
import ALI_BASKET from '@salesforce/resourceUrl/basket';
import ALI_SLIDE1 from '@salesforce/resourceUrl/slide1';
import ALI_SLIDE2 from '@salesforce/resourceUrl/slide2';
import ALI_SLIDE3 from '@salesforce/resourceUrl/slide3';
import ALI_SEARCH from '@salesforce/resourceUrl/search';
import QR_SEARCH from '@salesforce/resourceUrl/qr';
import ALI_BODY from '@salesforce/resourceUrl/body';
import PRODUCT1 from '@salesforce/resourceUrl/product1';
import PRODUCT2 from '@salesforce/resourceUrl/product2';
import PRODUCT3 from '@salesforce/resourceUrl/product3';
import PRODUCT4 from '@salesforce/resourceUrl/product4';
import PRODUCT5 from '@salesforce/resourceUrl/product5';
import PRODUCT6 from '@salesforce/resourceUrl/product6';
import MENU from '@salesforce/resourceUrl/menu';


export default class Basic extends LightningElement {
    aliLogo = ALI_EXPRESS_LOGO;
    aliBasket = ALI_BASKET;
    aliSlide1 = ALI_SLIDE1;
    aliSlide2 = ALI_SLIDE2;
    aliSlide3 = ALI_SLIDE3;
    aliSearch = ALI_SEARCH;
    aliQr = QR_SEARCH;
    aliBody = ALI_BODY;

    aliProduct1 = PRODUCT1;
    aliProduct2 = PRODUCT2;
    aliProduct3 = PRODUCT3;
    aliProduct4 = PRODUCT4;
    aliProduct5 = PRODUCT5;
    aliProduct6 = PRODUCT6;

    aliMenu = MENU;

    slideIndex = 1;
    hasRendered = false;

    renderedCallback() {
        if (!this.hasRendered) {
            this.showSlides(this.slideIndex);
            this.hasRendered = true;
        }
    }

    plusSlides(event) {
        let n = parseInt(event.target.dataset.n, 10);
        this.showSlides(this.slideIndex += n);
    }

    currentSlide(event) {
        let n = parseInt(event.target.dataset.n, 10);
        this.showSlides(this.slideIndex = n);
    }

    showSlides(n) {
        let i;
        let slides = this.template.querySelectorAll(".mySlides");
        

        if (!slides || slides.length === 0) return;

        if (n > slides.length) { this.slideIndex = 1; }
        if (n < 1) { this.slideIndex = slides.length; }

        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        
        
        slides[this.slideIndex - 1].style.display = "block";
        
    }
}

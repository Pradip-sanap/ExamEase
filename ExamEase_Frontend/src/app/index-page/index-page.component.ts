import { Component, HostListener, ElementRef } from '@angular/core';

@Component({
  selector: 'app-index-page',
  templateUrl: './index-page.component.html',
  styleUrls: ['./index-page.component.css']
})
export class IndexPageComponent {
  constructor(private el: ElementRef) { }

  private select(el: string, all = false): any {
    el = el.trim();
    if (all) {
      return Array.from(document.querySelectorAll(el));
    } else {
      return document.querySelector(el);
    }
  }

  private on(type: string, el: string, listener: EventListenerOrEventListenerObject, all = false): void {
    let selectEl = this.select(el, all);
    if (selectEl) {
      if (all) {
        selectEl.forEach((e: any) => e.addEventListener(type, listener));
      } else {
        selectEl.addEventListener(type, listener);
      }
    }
  }

  private onscroll(el: Element, listener: EventListenerOrEventListenerObject): void {
    el.addEventListener('scroll', listener);
  }

  private navbarlinksActive(): void {
    let position = window.scrollY + 200;
    let navbarlinks = this.select("#navbar .scrollto", true);
    navbarlinks.forEach((navbarlink: any) => {
      if (!navbarlink.hash) return;
      let section = this.select(navbarlink.hash);
      if (!section) return;
      if (
        position >= section.offsetTop &&
        position <= section.offsetTop + section.offsetHeight
      ) {
        navbarlink.classList.add("active");
      } else {
        navbarlink.classList.remove("active");
      }
    });
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(event: any): void {
    this.headerScrolled(event);
    this.toggleBackToTop(event);
    this.navbarlinksActive();
  }

  private headerScrolled(event: any): void {
    let selectHeader = this.select("#header");
    if (selectHeader) {
      if (window.scrollY > 100) {
        selectHeader.classList.add("header-scrolled");
      } else {
        selectHeader.classList.remove("header-scrolled");
      }
    }
  }

  private toggleBackToTop(event: any): void {
    let backToTop = this.select(".back-to-top");
    if (backToTop) {
      if (window.scrollY > 100) {
        backToTop.classList.add("active");
      } else {
        backToTop.classList.remove("active");
      }
    }
  }

  scrollToElement(elementId: string): void {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
    }
  }
}

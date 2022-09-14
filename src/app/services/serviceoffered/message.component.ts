import { Component, Input, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { Plugins } from '@capacitor/core'
const { Browser } = Plugins;

@Component({
    selector: 'app-message',
    template: '<p style="margin-left: 65px; margin-top: 0px; text-align: justify;margin-right:10px;" [innerHTML]="textHtml"></p>'
})
export class MessageComponent {
    @Input() textHtml: string = "";

    constructor(private router: Router) { }
    // Watch for clicks in our component
    @HostListener("click", ['$event'])
    onClick(event: MouseEvent) {
        // If we don't have an anchor tag, we don't need to do anything.
        if (event.target instanceof HTMLAnchorElement === false) {
            return;
        }
        // Prevent page from reloading
        event.preventDefault();
        let target = <HTMLAnchorElement>event.target;

        let a = target.toString()

        // console.log(target.target)
        // Checks if the anchor has a full url name or if target is "_blank"
        // That is, target external url
        if (target.target === '_blank') {
            // console.log(target.target)
            // open it in new window (You can decide to use window.location.href)
            // window.open(target.href);
            this.openLink(target.href);
            // console.log("stack")
        }
        else {
            // console.log("notstack")
            // handle valid angular route path
            const target = <HTMLAnchorElement>event.target;
            this.router.navigate([target.pathname]);
        }


        // let target = <HTMLAnchorElement>event.target;
        // Navigate to the path in the link
        // this.router.navigate([target.pathname]);
    }

    async openLink(url: string) {
        await Browser.open({ url: url });
    }


}
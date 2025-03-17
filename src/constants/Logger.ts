export const logger = (message="", desc:any="", otherParams="") =>  {
    if (message) {
        if (__DEV__) {
            console.log(message, desc, otherParams);
        }
    }
}
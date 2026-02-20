/*
    * Only inputs with a 'required' class will be validated *

    * Invalid inputs will have a class named 'invalid' added to them, so the dev can make his own css separately. *

    This form validation script has two types of validation, an individual field validation that validates only the modified input meant to
    be used with keyup/change, and an onsubmit validation that fires when user clicks the submit button.

    Keyup/change validation can be used by calling 'loadResponsiveValidation' once page content is loaded.

    On submit validation can be used by calling 'onSubmitValidation' when submitting a form with an event.preventDefault.

    For password inputs, function 'setPasswordRequirements' can be called passing boolean values that will enable extra
    requirements, these being, respectively: require uppercase char, require a number, require special char
    All of password requirements but the 8 minimum length are disabled by default.
*/

const formValidation = (() => {
    const email_regex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    let invalid_fields = [];
    let requires_uppercase = false;
    let requires_number = false;
    let requires_symbol = false;
    let min_length = 8;

    /**
     * 
     * @param {number} _min_length_ 
     * @param {boolean} uppercase 
     * @param {boolean} number 
     * @param {boolean} symbol 
     * @returns {boolean}
     */
    function setPasswordRequirements(_min_length_, uppercase, number, symbol){
        if(_min_length_.length) 
            min_length = _min_length_;

        if(uppercase) 
            requires_uppercase = uppercase == true;

        if(number) 
            requires_number = number == true;

        if(symbol) 
            requires_symbol = symbol == true;
    }

    /**
     * 
     * @returns {string}
     */
    function getPasswordRequirements(){
        return `requires_uppercase: ${requires_uppercase}\n
                requires_number: ${requires_number}\n
                requires_symbol: ${requires_symbol}`;
    }
    
    /**
     * 
     * @param {object} _form_ 
     * @param {object} input 
     * @returns {boolean}
     */
    function checkTextInputs(_form_, input = null){
        //single field validation
        if(input !== null){ 
            const index = invalid_fields.indexOf(input);

            if(!input.value.length){
                if(invalid_fields.indexOf(input) === -1){ //if not in array
                    invalid_fields.push(input);
                } 

                input.classList.add("invalid");
                return false; 
            }

            if(index > -1) invalid_fields.splice(index, 1); //removes input from invalid array
            input.classList.remove("invalid");

            return true;
        }

        //multiple fields validation
        const inputs = _form_.querySelectorAll("input.required[type='text']");
        let invalid_inputs = [];

        inputs.forEach(input => {
            if(!input.value.length){
                input.classList.add("invalid");
                invalid_inputs.push(input);
                return; //continue
            }

            input.classList.remove("invalid");
        });

        if(invalid_inputs.length){ 
            invalid_fields.push(...invalid_inputs); 
            return false; 
        } 

        return true;
    }

    /**
     * 
     * @param {object} _form_ 
     * @param {object} input 
     * @returns {boolean}
     */
    function checkDates(_form_, input = null){
        //single field validation
        if(input !== null){ 
            const index = invalid_fields.indexOf(input);

            if(input.value.length != 10){
                if(invalid_fields.indexOf(input) === -1){ //if not in array
                    invalid_fields.push(input);
                } 

                input.classList.add("invalid");
                return false; 
            }

            if(index > -1) invalid_fields.splice(index, 1); //removes input from invalid array
            input.classList.remove("invalid");

            return true;
        }

        //multiple fields validation
        const dates = _form_.querySelectorAll("input.required[type='date']");
        let invalid_inputs = [];

        dates.forEach(date => {
            if(date.value.length != 10){
                date.classList.add("invalid");
                invalid_inputs.push(date);
                return; //continue
            }

            date.classList.remove("invalid");
        });

        if(invalid_inputs.length){ 
            invalid_fields.push(...invalid_inputs); 
            return false; 
        } 

        return true;
    }

    /**
     * 
     * @param {object} _form_ 
     * @param {object} input 
     * @returns {boolean}
     */
    function checkDatetimes(_form_, input = null){
        //single field validation
        if(input !== null){ 
            const index = invalid_fields.indexOf(input);

            if(input.value.length != 16){
                if(invalid_fields.indexOf(input) === -1){ //if not in array
                    invalid_fields.push(input);
                } 

                input.classList.add("invalid");
                return false; 
            }

            if(index > -1) invalid_fields.splice(index, 1); //removes input from invalid array
            input.classList.remove("invalid");

            return true;
        }

        //multiple fields validation
        const dates = _form_.querySelectorAll("input.required[type='datetime-local']");
        let invalid_inputs = [];

        dates.forEach(date => {
            if(date.value.length != 16){
                date.classList.add("invalid");
                invalid_inputs.push(date);
                return; //continue
            }

            date.classList.remove("invalid");
        });

        if(invalid_inputs.length){ 
            invalid_fields.push(...invalid_inputs); 
            return false; 
        } 

        return true;
    }

    /**
     * 
     * @param {object} _form_ 
     * @param {object} input 
     * @returns {boolean}
     */
    function checkSelects(_form_, input = null){
        //single field validation
        if(input !== null){ 
            const index = invalid_fields.indexOf(input);

            if(!input.value.length){ 
                if(invalid_fields.indexOf(input) === -1){ //if not in array
                    invalid_fields.push(input);
                }

                input.classList.add("invalid");
                return false; 
            }

            if(index > -1) invalid_fields.splice(index, 1); //removes input from invalid array
            input.classList.remove("invalid");

            return true;
        }

        //multiple fields validation
        const selects = _form_.querySelectorAll("select.required");
        let invalid_selects = [];

        selects.forEach(select=> {
            if(!select.value.length){
                select.classList.add("invalid");
                invalid_selects.push(select)
                return; //continue
            }

            select.classList.remove("invalid");
        });

        if(invalid_selects.length){ 
            invalid_fields.push(...invalid_selects); 
            return false; 
        }

        return true;
    }

    /**
     * 
     * @param {object} _form_ 
     * @param {object} input 
     * @returns {boolean}
     */
    function checkTextareas(_form_, input = null){
        //single field validation
        if(input !== null){
            const index = invalid_fields.indexOf(input);

            if(!input.value.length){ 
                if(invalid_fields.indexOf(input) === -1){ //if not in array
                    invalid_fields.push(input);
                }

                input.classList.add("invalid");
                return false; 
            }

            if(index > -1) invalid_fields.splice(index, 1); //removes input from invalid array
            input.classList.remove("invalid");

            return true;
        }

        //multiple fields validation
        const textareas = _form_.querySelectorAll("textarea.required");
        let invalid_textareas = [];

        textareas.forEach(textarea => {
            if(!textarea.value.length){
                textarea.classList.add("invalid");
                invalid_textareas.push(textarea);
                return; //continue
            }

            textarea.classList.remove("invalid");
        });
        
        if(invalid_textareas.length){ 
            invalid_fields.push(...invalid_textareas); 
            return false; 
        }

        return true;
    }

    /**
     * 
     * @param {object} _form_ 
     * @param {object} input 
     * @returns {boolean}
     */
    function checkEmails(_form_, input = null){
        //single field validation
        if(input !== null){
            const index = invalid_fields.indexOf(input);

            if(!input.value.match(email_regex)){
                if(invalid_fields.indexOf(input) === -1){ //if not in array
                    invalid_fields.push(input);
                }

                input.classList.add("invalid");
                return false; 
            }

            if(index > -1) invalid_fields.splice(index, 1); //removes input from invalid array
            input.classList.remove("invalid");

            return true;
        }

        //multiple fields validation
        const emails = _form_.querySelectorAll("input.required[type='email']");
        let invalid_emails = [];

        emails.forEach(email => {
            if(!email.value.match(email_regex)){
                email.classList.add("invalid");
                invalid_emails.push(email);
                return; //continue
            }

            email.classList.remove("invalid");
        });
        
        if(invalid_emails.length){ 
            invalid_fields.push(...invalid_emails); 
            return false;
        }

        return true;
    }

    /**
     * 
     * @param {object} _form_ 
     * @param {object} input 
     * @returns {boolean}
     */
    function checkPasswords(_form_, input = null){
        //single field validation
        if(input !== null){
            const index = invalid_fields.indexOf(input);

            if(
                input.value.length < min_length
                || (requires_uppercase && !input.value.match(/[A-Z]+/gm)) 
                || (requires_number && !input.value.match(/[\d]+/gm)) 
                || (requires_symbol && !input.value.match(/[^\da-zA-Z]+/gm))
            ){ 
                if(invalid_fields.indexOf(input) === -1){ //if not in array
                    invalid_fields.push(input);
                }

                input.classList.add("invalid");
                return false; 
            }
            
            if(index > -1) invalid_fields.splice(index, 1); //removes input from invalid array
            input.classList.remove("invalid");

            return true;
        }

        //multiple fields validation
        const passwords = _form_.querySelectorAll("input.required[type='password']");
        let invalid_passwords = [];

        passwords.forEach(password => {
            if(
                password.value.length < min_length
                || (requires_uppercase && !password.value.match(/[A-Z]+/gm)) 
                || (requires_number && !password.value.match(/[\d]+/gm)) 
                || (requires_symbol && !password.value.match(/[^\da-zA-Z]+/gm))
            ){
                password.classList.add("invalid");
                invalid_passwords.push(password);
                return; //continue
            }

            password.classList.remove("invalid");
        });
        
        if(invalid_passwords.length){ 
            invalid_fields.push(...invalid_passwords); 
            return false; 
        }

        return true;
    }

    /**
     * 
     * @param {object} _form_ 
     * @returns {boolean}
     */
    function onSubmitValidation(_form_){
        const check_inputs = checkTextInputs(_form_);
        const check_dates = checkDates(_form_);
        const check_datetimes = checkDatetimes(_form_);
        const check_selects = checkSelects(_form_);
        const check_emails = checkEmails(_form_);
        const check_passwords = checkPasswords(_form_);
        const check_textareas = checkTextareas(_form_);
        
        return check_inputs 
            && check_dates 
            && check_datetimes
            && check_selects 
            && check_emails 
            && check_passwords 
            && check_textareas;
    }

    /**
     * 
     * @param {object} _form_ 
     * @param {object} _submit_ 
     * @returns {void}
     */
    function loadResponsiveValidation(_form_, _submit_){
        let form_elements = _form_.querySelectorAll("input.required, select.required, textarea.required");

        form_elements.forEach(element => {
            element.addEventListener("keyup", function(event){
                responsiveValidation(event.target, _form_, _submit_);
            });

            element.addEventListener("change", function(event){
                responsiveValidation(event.target, _form_, _submit_);
            });
        });
    }

    /**
     * 
     * @param {object} input 
     * @param {object} _form_ 
     * @param {object} _submit_ 
     * @returns {boolean}
     */
    function responsiveValidation(input, _form_, _submit_){
        switch(input.type){ 
            case "text":
                checkTextInputs(_form_, input);
                break;

            case "date":
                checkDates(_form_, input);
                break;

            case "datetime-local":
                checkDatetimes(_form_, input);
                break;

            case "select-one":
                checkSelects(_form_, input);
                break;

            case "email":
                checkEmails(_form_, input);
                break;

            case "password":
                checkPasswords(_form_, input);
                break;

            case "textarea":
                checkTextareas(_form_, input);
                break;

            case "checkbox":
                break;

            case "radio":
                break;

            case "file":
                break;
        }

        if(invalid_fields.length){
            if(_submit_ !== undefined) _submit_.disabled = true;

            return false;
        }

        if(_submit_ !== undefined) _submit_.disabled = false;

        return true;        
    }

    //functions stated here are visible outside of this scope
    return{
        onSubmitValidation,
        loadResponsiveValidation,
        getPasswordRequirements,
        setPasswordRequirements,
    }
})();

/*
function NamedOne(first, last) {
// -- SHOULD be changed --
    this.firstName = first;
    this.lastName = last;
    this.fullName = this.firstName + ' ' + this.lastName;
}
*/
/*
function NamedOne(first, last) {
    this.firstName = first;
    this.lastName = last;

    Object.defineProperty(this, "fullName", {
        get: () => `${this.firstName} ${this.lastName}`,
        set: (value) => {
            const parts = value.split(" ");

            if (parts.length === 2) {
                this.firstName = parts[0];
                this.lastName = parts[1];
            }
        }
    });
}
*/
class NamedOne {
    constructor(first, last) {
        this.firstName = first;
        this.lastName = last;
    }

    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    }

    set fullName(value) {
        const parts = value.split(" ");

        if (parts.length === 2) {
            this.firstName = parts[0];
            this.lastName = parts[1];
        }
    }
}

module.exports = NamedOne;

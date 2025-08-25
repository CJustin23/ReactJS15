import React, { Component } from 'react';

type Email = {
    email: string,
};

export default class FormInput extends Component<object, Email> {
    constructor(props: object) {
        super(props);
        this.state = {
            email: "",
        };
    }

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Giá trị nhập", this.state.email);
        this.setState({
            email: "",
        });
    };

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        this.setState({
            email: value,
        });
    };

    render() {
        return (
            <div>
                <form action="" onSubmit={this.handleSubmit}>
                    <h1>Form</h1>
                    <label htmlFor="">Email</label>
                    <br />
                    <input
                        type="text"
                        name="email"
                        placeholder="nhập email"
                        onChange={this.handleChange}
                        value={this.state.email}
                    />
                    <button>Submit</button>
                </form>
            </div>
        );
    }
}
import React, { Component } from 'react';

type State = {
    date: string;
    submit: string;
    tempDate:string;
};

export default class Days extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            date: "",
            submit: "",
            tempDate:"",
        };
    }

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); 
        this.setState({ tempDate: this.state.date });
    };

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ date: e.target.value }); 
    };

    render() {
        return (
            <div>
                <form action="" onSubmit={this.handleSubmit}>
                    <h3>Ngày sinh {this.state.tempDate}</h3>
                    <input
                        type="date"
                        
                        onChange={this.handleChange}
                    />
                    <br />
                    <button type="submit">Submit</button>
                </form>
                
            </div>
        );
    }
}
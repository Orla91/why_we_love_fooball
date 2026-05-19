import React, { Component } from "react";

export class Form extends Component {
  state = {
    ime: "Moje ime",
    prezime: "",
    lozinka: "",
    poruka: "",
  };

  onSubmit = (e) => {
    e.preventDefault();

    this.setState({
      poruka: "Unijeli ste: " + this.state.ime + " " + this.state.prezime,
    });
  };

  render() {
    return (
      <div>
        <h1>{this.state.ime}</h1>

        <form onSubmit={this.onSubmit}>
          <input
            placeholder="ime"
            value={this.state.ime}
            onChange={(e) => this.setState({ ime: e.target.value })}
          />

          <input
            placeholder="prezime"
            value={this.state.prezime}
            onChange={(e) => this.setState({ prezime: e.target.value })}
          />

          <input
            placeholder="lozinka"
            type="password"
            value={this.state.lozinka}
            onChange={(e) => this.setState({ lozinka: e.target.value })}
          />

          <button type="submit">Potvrdi</button>
        </form>

        <p>{this.state.poruka}</p>
      </div>
    );
  }
}

export default Form;

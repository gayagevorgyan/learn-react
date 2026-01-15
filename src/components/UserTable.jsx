import React from "react";

export class UserTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      filteredUsers: [],
      loading: true,
      searchTerm: '',
      sortField: 'name',
      sortDirection: 'asc'
    };
  }

  componentDidMount() {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(users => {
        this.setState({ 
          users, 
          filteredUsers: users, 
          loading: false 
        });
      });
  }

  componentDidUpdate(prevProps, prevState) {
    // Re-filter when search term changes
    if (prevState.searchTerm !== this.state.searchTerm) {
      this.filterUsers();
    }
    // Re-sort when sort settings change
    if (prevState.sortField !== this.state.sortField || 
        prevState.sortDirection !== this.state.sortDirection) {
      this.sortUsers();
    }
  }

  filterUsers = () => {
    const { users, searchTerm } = this.state;
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    this.setState({ filteredUsers: filtered });
  }

  sortUsers = () => {
    const { filteredUsers, sortField, sortDirection } = this.state;
    const sorted = [...filteredUsers].sort((a, b) => {
      if (a[sortField] < b[sortField]) 
        return sortDirection === 'asc' ? -1 : 1;
      if (a[sortField] > b[sortField]) 
        return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
    this.setState({ filteredUsers: sorted });
  }

  render() {
    const { filteredUsers, loading, searchTerm } = this.state;
    
    if (loading) return <p>Օգտատերերը բեռնվում են...</p>;      
    return (
      <div>
        <input
          type="text"
          placeholder="Որոնել անունով..."
          value={searchTerm}
          onChange={(e) => {
            this.setState({ searchTerm: e.target.value });
          }}
        />
        <table>
          <thead>
            <tr>
              <th onClick={() => this.handleSort('name')}>Անուն</th>
              <th onClick={() => this.handleSort('email')}>Էլ. փոստ</th>
              <th onClick={() => this.handleSort('company')}>Ընկերություն</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.company.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  handleSort = (field) => { 
    this.setState(prevState => ({ 
      sortField: field, 
      sortDirection: prevState.sortField === field && prevState.sortDirection === 'asc' ? 'desc' : 'asc' 
    })); 
  } 
}

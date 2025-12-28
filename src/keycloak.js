import Keycloak from 'keycloak-js';

// Pass your local server details
const keycloak = new Keycloak({
    url: 'http://localhost:8181', // key clock server runing port Your custom port
    realm: 'my-app-realm',
    clientId: 'react-client',
});

export default keycloak;
import type { INodeProperties } from 'n8n-workflow';

export const identityActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Actions"
					]
				}
			},
			"options": [
				{
					"name": "Identity API Connectors Identity API Connector Upload Client Certificate",
					"value": "Identity API Connectors Identity API Connector Upload Client Certificate",
					"action": "Invoke action uploadClientCertificate",
					"description": "Upload a PKCS 12 format key (.pfx) to an API connector's authentication configuration. The input is a base-64 encoded value of the PKCS 12 certificate contents. This method returns an apiConnector.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identity/apiConnectors/{{$parameter[\"identityApiConnector-id\"]}}/microsoft.graph.uploadClientCertificate"
						}
					}
				},
				{
					"name": "Identity B 2 X User Flows B 2 X Identity User Flow User Attribute Assignments Set Order",
					"value": "Identity B 2 X User Flows B 2 X Identity User Flow User Attribute Assignments Set Order",
					"action": "Invoke action setOrder",
					"description": "Set the order of identityUserFlowAttributeAssignments being collected within a user flow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identity/b2xUserFlows/{{$parameter[\"b2xIdentityUserFlow-id\"]}}/userAttributeAssignments/microsoft.graph.setOrder"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /identity/apiConnectors/{identityApiConnector-id}/microsoft.graph.uploadClientCertificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Actions"
					],
					"operation": [
						"Identity API Connectors Identity API Connector Upload Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Actions"
					],
					"operation": [
						"Identity API Connectors Identity API Connector Upload Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "Pkcs 12 Value",
			"name": "pkcs12Value",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "pkcs12Value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Actions"
					],
					"operation": [
						"Identity API Connectors Identity API Connector Upload Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /identity/b2xUserFlows/{b2xIdentityUserFlow-id}/userAttributeAssignments/microsoft.graph.setOrder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Actions"
					],
					"operation": [
						"Identity B 2 X User Flows B 2 X Identity User Flow User Attribute Assignments Set Order"
					]
				}
			}
		},
		{
			"displayName": "New Assignment Order",
			"name": "newAssignmentOrder",
			"type": "json",
			"default": "{\n  \"order\": [\n    null\n  ]\n}",
			"routing": {
				"send": {
					"property": "newAssignmentOrder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Actions"
					],
					"operation": [
						"Identity B 2 X User Flows B 2 X Identity User Flow User Attribute Assignments Set Order"
					]
				}
			}
		},
];

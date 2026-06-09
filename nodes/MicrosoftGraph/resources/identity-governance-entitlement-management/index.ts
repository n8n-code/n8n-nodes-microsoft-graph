import type { INodeProperties } from 'n8n-workflow';

export const identityGovernanceEntitlementManagementDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					]
				}
			},
			"options": [
				{
					"name": "Identity Governance Delete Entitlement Management",
					"value": "Identity Governance Delete Entitlement Management",
					"action": "Delete navigation property entitlementManagement for identityGovernance",
					"description": "Delete navigation property entitlementManagement for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement"
						}
					}
				},
				{
					"name": "Identity Governance Get Entitlement Management",
					"value": "Identity Governance Get Entitlement Management",
					"action": "Get entitlementManagement from identityGovernance",
					"description": "Get entitlementManagement from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement"
						}
					}
				},
				{
					"name": "Identity Governance Update Entitlement Management",
					"value": "Identity Governance Update Entitlement Management",
					"action": "Update the navigation property entitlementManagement in identityGovernance",
					"description": "Update the navigation property entitlementManagement in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management List Access Package Assignment Approvals",
					"value": "Identity Governance Entitlement Management List Access Package Assignment Approvals",
					"action": "Get accessPackageAssignmentApprovals from identityGovernance",
					"description": "Approval stages for decisions associated with access package assignment requests.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Create Access Package Assignment Approvals",
					"value": "Identity Governance Entitlement Management Create Access Package Assignment Approvals",
					"action": "Create new navigation property to accessPackageAssignmentApprovals for identityGovernance",
					"description": "Create new navigation property to accessPackageAssignmentApprovals for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Delete Access Package Assignment Approvals",
					"value": "Identity Governance Entitlement Management Delete Access Package Assignment Approvals",
					"action": "Delete navigation property accessPackageAssignmentApprovals for identityGovernance",
					"description": "Delete navigation property accessPackageAssignmentApprovals for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{{$parameter[\"approval-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Get Access Package Assignment Approvals",
					"value": "Identity Governance Entitlement Management Get Access Package Assignment Approvals",
					"action": "Get accessPackageAssignmentApprovals from identityGovernance",
					"description": "Approval stages for decisions associated with access package assignment requests.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{{$parameter[\"approval-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Update Access Package Assignment Approvals",
					"value": "Identity Governance Entitlement Management Update Access Package Assignment Approvals",
					"action": "Update the navigation property accessPackageAssignmentApprovals in identityGovernance",
					"description": "Update the navigation property accessPackageAssignmentApprovals in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{{$parameter[\"approval-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Package Assignment Approvals List Stages",
					"value": "Identity Governance Entitlement Management Access Package Assignment Approvals List Stages",
					"action": "List approval stages",
					"description": "In Azure AD entitlement management, list the approvalStage objects associated with an approval object. This call can be made by an approver, providing the identifier of the access package assignment request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{{$parameter[\"approval-id\"]}}/stages"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Package Assignment Approvals Create Stages",
					"value": "Identity Governance Entitlement Management Access Package Assignment Approvals Create Stages",
					"action": "Create new navigation property to stages for identityGovernance",
					"description": "Create new navigation property to stages for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{{$parameter[\"approval-id\"]}}/stages"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Package Assignment Approvals Delete Stages",
					"value": "Identity Governance Entitlement Management Access Package Assignment Approvals Delete Stages",
					"action": "Delete navigation property stages for identityGovernance",
					"description": "Delete navigation property stages for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{{$parameter[\"approval-id\"]}}/stages/{{$parameter[\"approvalStage-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Package Assignment Approvals Get Stages",
					"value": "Identity Governance Entitlement Management Access Package Assignment Approvals Get Stages",
					"action": "Get stages from identityGovernance",
					"description": "A collection of stages in the approval decision.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{{$parameter[\"approval-id\"]}}/stages/{{$parameter[\"approvalStage-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Package Assignment Approvals Update Stages",
					"value": "Identity Governance Entitlement Management Access Package Assignment Approvals Update Stages",
					"action": "Update the navigation property stages in identityGovernance",
					"description": "Update the navigation property stages in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{{$parameter[\"approval-id\"]}}/stages/{{$parameter[\"approvalStage-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management List Access Packages",
					"value": "Identity Governance Entitlement Management List Access Packages",
					"action": "List accessPackages",
					"description": "Retrieve a list of accessPackage objects.  The resulting list includes all the access packages that the caller has access to read, across all catalogs.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Create Access Packages",
					"value": "Identity Governance Entitlement Management Create Access Packages",
					"action": "Create accessPackage",
					"description": "Create a new accessPackage object. The access package will be added to an existing accessPackageCatalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/accessPackages"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Delete Access Packages",
					"value": "Identity Governance Entitlement Management Delete Access Packages",
					"action": "Delete navigation property accessPackages for identityGovernance",
					"description": "Delete navigation property accessPackages for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Get Access Packages",
					"value": "Identity Governance Entitlement Management Get Access Packages",
					"action": "Get accessPackages from identityGovernance",
					"description": "Access packages define the collection of resource roles and the policies for which subjects can request or be assigned access to those resources.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Update Access Packages",
					"value": "Identity Governance Entitlement Management Update Access Packages",
					"action": "Update the navigation property accessPackages in identityGovernance",
					"description": "Update the navigation property accessPackages in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages List Access Packages Incompatible With",
					"value": "Identity Governance Entitlement Management Access Packages List Access Packages Incompatible With",
					"action": "List accessPackagesIncompatibleWith",
					"description": "Retrieve a list of the accessPackage objects that have marked a specified accessPackage as incompatible.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/accessPackagesIncompatibleWith"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Get Access Packages Incompatible With",
					"value": "Identity Governance Entitlement Management Access Packages Get Access Packages Incompatible With",
					"action": "Get accessPackagesIncompatibleWith from identityGovernance",
					"description": "The access packages that are incompatible with this package. Read-only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/accessPackagesIncompatibleWith/{{$parameter[\"accessPackage-id1\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages List Assignment Policies",
					"value": "Identity Governance Entitlement Management Access Packages List Assignment Policies",
					"action": "Get assignmentPolicies from identityGovernance",
					"description": "Get assignmentPolicies from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Create Assignment Policies",
					"value": "Identity Governance Entitlement Management Access Packages Create Assignment Policies",
					"action": "Create new navigation property to assignmentPolicies for identityGovernance",
					"description": "Create new navigation property to assignmentPolicies for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Delete Assignment Policies",
					"value": "Identity Governance Entitlement Management Access Packages Delete Assignment Policies",
					"action": "Delete navigation property assignmentPolicies for identityGovernance",
					"description": "Delete navigation property assignmentPolicies for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Get Assignment Policies",
					"value": "Identity Governance Entitlement Management Access Packages Get Assignment Policies",
					"action": "Get assignmentPolicies from identityGovernance",
					"description": "Get assignmentPolicies from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Update Assignment Policies",
					"value": "Identity Governance Entitlement Management Access Packages Update Assignment Policies",
					"action": "Update the navigation property assignmentPolicies in identityGovernance",
					"description": "Update the navigation property assignmentPolicies in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Assignment Policies Get Access Package",
					"value": "Identity Governance Entitlement Management Access Packages Assignment Policies Get Access Package",
					"action": "Get accessPackage from identityGovernance",
					"description": "Access package containing this policy. Read-only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/accessPackage"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Assignment Policies Get Catalog",
					"value": "Identity Governance Entitlement Management Access Packages Assignment Policies Get Catalog",
					"action": "Get catalog from identityGovernance",
					"description": "Catalog of the access package containing this policy. Read-only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/catalog"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Assignment Policies List Questions",
					"value": "Identity Governance Entitlement Management Access Packages Assignment Policies List Questions",
					"action": "Get questions from identityGovernance",
					"description": "Get questions from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Assignment Policies Create Questions",
					"value": "Identity Governance Entitlement Management Access Packages Assignment Policies Create Questions",
					"action": "Create new navigation property to questions for identityGovernance",
					"description": "Create new navigation property to questions for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Assignment Policies Delete Questions",
					"value": "Identity Governance Entitlement Management Access Packages Assignment Policies Delete Questions",
					"action": "Delete navigation property questions for identityGovernance",
					"description": "Delete navigation property questions for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions/{{$parameter[\"accessPackageQuestion-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Assignment Policies Get Questions",
					"value": "Identity Governance Entitlement Management Access Packages Assignment Policies Get Questions",
					"action": "Get questions from identityGovernance",
					"description": "Get questions from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions/{{$parameter[\"accessPackageQuestion-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Assignment Policies Update Questions",
					"value": "Identity Governance Entitlement Management Access Packages Assignment Policies Update Questions",
					"action": "Update the navigation property questions in identityGovernance",
					"description": "Update the navigation property questions in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions/{{$parameter[\"accessPackageQuestion-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Get Catalog",
					"value": "Identity Governance Entitlement Management Access Packages Get Catalog",
					"action": "Get catalog from identityGovernance",
					"description": "Get catalog from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/catalog"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages List Incompatible Access Packages",
					"value": "Identity Governance Entitlement Management Access Packages List Incompatible Access Packages",
					"action": "List incompatibleAccessPackages",
					"description": "Retrieve a list of the accessPackage objects that have been marked as incompatible on an accessPackage.  ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleAccessPackages"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages List Ref Incompatible Access Packages",
					"value": "Identity Governance Entitlement Management Access Packages List Ref Incompatible Access Packages",
					"action": "List incompatibleAccessPackages",
					"description": "Retrieve a list of the accessPackage objects that have been marked as incompatible on an accessPackage.  ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleAccessPackages/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Create Ref Incompatible Access Packages",
					"value": "Identity Governance Entitlement Management Access Packages Create Ref Incompatible Access Packages",
					"action": "Create new navigation property ref to incompatibleAccessPackages for identityGovernance",
					"description": "Create new navigation property ref to incompatibleAccessPackages for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleAccessPackages/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Delete Ref Incompatible Access Packages",
					"value": "Identity Governance Entitlement Management Access Packages Delete Ref Incompatible Access Packages",
					"action": "Delete ref of navigation property incompatibleAccessPackages for identityGovernance",
					"description": "Delete ref of navigation property incompatibleAccessPackages for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleAccessPackages/{{$parameter[\"accessPackage-id1\"]}}/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages List Incompatible Groups",
					"value": "Identity Governance Entitlement Management Access Packages List Incompatible Groups",
					"action": "List incompatibleGroups",
					"description": "Retrieve a list of the group objects that have been marked as incompatible on an accessPackage.  ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleGroups"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages List Ref Incompatible Groups",
					"value": "Identity Governance Entitlement Management Access Packages List Ref Incompatible Groups",
					"action": "List incompatibleGroups",
					"description": "Retrieve a list of the group objects that have been marked as incompatible on an accessPackage.  ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleGroups/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Create Ref Incompatible Groups",
					"value": "Identity Governance Entitlement Management Access Packages Create Ref Incompatible Groups",
					"action": "Create new navigation property ref to incompatibleGroups for identityGovernance",
					"description": "Create new navigation property ref to incompatibleGroups for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleGroups/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Delete Ref Incompatible Groups",
					"value": "Identity Governance Entitlement Management Access Packages Delete Ref Incompatible Groups",
					"action": "Delete ref of navigation property incompatibleGroups for identityGovernance",
					"description": "Delete ref of navigation property incompatibleGroups for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleGroups/{{$parameter[\"group-id\"]}}/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management List Assignment Policies",
					"value": "Identity Governance Entitlement Management List Assignment Policies",
					"action": "List assignmentPolicies",
					"description": "In Azure AD entitlement management, retrieve a list of accessPackageAssignmentPolicy objects. If the delegated user is in a directory role, the resulting list includes all the assignment policies that the caller has access to read, across all catalogs and access packages. If the delegated user is an access package manager or catalog owner, they should instead retrieve the policies for the access packages they can read with list accessPackages by including `$expand=accessPackageAssignmentPolicies` as a query parameter.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignmentPolicies"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Create Assignment Policies",
					"value": "Identity Governance Entitlement Management Create Assignment Policies",
					"action": "Create assignmentPolicies",
					"description": "In Azure AD entitlement management, create a new accessPackageAssignmentPolicy object.  The request will include a reference to the accessPackage that will contain this policy, which must already exist.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/assignmentPolicies"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Delete Assignment Policies",
					"value": "Identity Governance Entitlement Management Delete Assignment Policies",
					"action": "Delete navigation property assignmentPolicies for identityGovernance",
					"description": "Delete navigation property assignmentPolicies for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Get Assignment Policies",
					"value": "Identity Governance Entitlement Management Get Assignment Policies",
					"action": "Get assignmentPolicies from identityGovernance",
					"description": "Access package assignment policies govern which subjects can request or be assigned an access package via an access package assignment.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Update Assignment Policies",
					"value": "Identity Governance Entitlement Management Update Assignment Policies",
					"action": "Update the navigation property assignmentPolicies in identityGovernance",
					"description": "Update the navigation property assignmentPolicies in identityGovernance",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/identityGovernance/entitlementManagement/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Policies Get Access Package",
					"value": "Identity Governance Entitlement Management Assignment Policies Get Access Package",
					"action": "Get accessPackage from identityGovernance",
					"description": "Access package containing this policy. Read-only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/accessPackage"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Policies Get Catalog",
					"value": "Identity Governance Entitlement Management Assignment Policies Get Catalog",
					"action": "Get catalog from identityGovernance",
					"description": "Catalog of the access package containing this policy. Read-only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/catalog"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Policies List Questions",
					"value": "Identity Governance Entitlement Management Assignment Policies List Questions",
					"action": "Get questions from identityGovernance",
					"description": "Get questions from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Policies Create Questions",
					"value": "Identity Governance Entitlement Management Assignment Policies Create Questions",
					"action": "Create new navigation property to questions for identityGovernance",
					"description": "Create new navigation property to questions for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Policies Delete Questions",
					"value": "Identity Governance Entitlement Management Assignment Policies Delete Questions",
					"action": "Delete navigation property questions for identityGovernance",
					"description": "Delete navigation property questions for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions/{{$parameter[\"accessPackageQuestion-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Policies Get Questions",
					"value": "Identity Governance Entitlement Management Assignment Policies Get Questions",
					"action": "Get questions from identityGovernance",
					"description": "Get questions from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions/{{$parameter[\"accessPackageQuestion-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Policies Update Questions",
					"value": "Identity Governance Entitlement Management Assignment Policies Update Questions",
					"action": "Update the navigation property questions in identityGovernance",
					"description": "Update the navigation property questions in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions/{{$parameter[\"accessPackageQuestion-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management List Assignment Requests",
					"value": "Identity Governance Entitlement Management List Assignment Requests",
					"action": "List assignmentRequests",
					"description": "In Azure AD entitlement management, retrieve a list of accessPackageAssignmentRequest objects.  The resulting list includes all the assignment requests, current and well as expired, that the caller has access to read, across all catalogs and access packages.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignmentRequests"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Create Assignment Requests",
					"value": "Identity Governance Entitlement Management Create Assignment Requests",
					"action": "Create accessPackageAssignmentRequest",
					"description": "In Azure AD Entitlement Management, create a new accessPackageAssignmentRequest object.  This operation is used to assign a user to an access package, update the assignment, or to remove an access package assignment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/assignmentRequests"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Delete Assignment Requests",
					"value": "Identity Governance Entitlement Management Delete Assignment Requests",
					"action": "Delete navigation property assignmentRequests for identityGovernance",
					"description": "Delete navigation property assignmentRequests for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/assignmentRequests/{{$parameter[\"accessPackageAssignmentRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Get Assignment Requests",
					"value": "Identity Governance Entitlement Management Get Assignment Requests",
					"action": "Get assignmentRequests from identityGovernance",
					"description": "Access package assignment requests created by or on behalf of a subject.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignmentRequests/{{$parameter[\"accessPackageAssignmentRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Update Assignment Requests",
					"value": "Identity Governance Entitlement Management Update Assignment Requests",
					"action": "Update the navigation property assignmentRequests in identityGovernance",
					"description": "Update the navigation property assignmentRequests in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/assignmentRequests/{{$parameter[\"accessPackageAssignmentRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Requests Get Access Package",
					"value": "Identity Governance Entitlement Management Assignment Requests Get Access Package",
					"action": "Get accessPackage from identityGovernance",
					"description": "The access package associated with the accessPackageAssignmentRequest. An access package defines the collections of resource roles and the policies for how one or more users can get access to those resources. Read-only. Nullable.  Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignmentRequests/{{$parameter[\"accessPackageAssignmentRequest-id\"]}}/accessPackage"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Requests Get Assignment",
					"value": "Identity Governance Entitlement Management Assignment Requests Get Assignment",
					"action": "Get assignment from identityGovernance",
					"description": "For a requestType of userAdd or adminAdd, this is an access package assignment requested to be created.  For a requestType of userRemove, adminRemove or systemRemove, this has the id property of an existing assignment to be removed.   Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignmentRequests/{{$parameter[\"accessPackageAssignmentRequest-id\"]}}/assignment"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Requests Get Requestor",
					"value": "Identity Governance Entitlement Management Assignment Requests Get Requestor",
					"action": "Get requestor from identityGovernance",
					"description": "The subject who requested or, if a direct assignment, was assigned. Read-only. Nullable. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignmentRequests/{{$parameter[\"accessPackageAssignmentRequest-id\"]}}/requestor"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management List Assignments",
					"value": "Identity Governance Entitlement Management List Assignments",
					"action": "List assignments",
					"description": "In Azure AD entitlement management, retrieve a list of accessPackageAssignment objects. For directory-wide administrators, the resulting list includes all the assignments, current and well as expired, that the caller has access to read, across all catalogs and access packages.  If the caller is on behalf of a delegated user who is assigned only to catalog-specific delegated administrative roles, the request must supply a filter to indicate a specific access package, such as: `$filter=accessPackage/id eq 'a914b616-e04e-476b-aa37-91038f0b165b'`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignments"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Create Assignments",
					"value": "Identity Governance Entitlement Management Create Assignments",
					"action": "Create new navigation property to assignments for identityGovernance",
					"description": "Create new navigation property to assignments for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/assignments"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Delete Assignments",
					"value": "Identity Governance Entitlement Management Delete Assignments",
					"action": "Delete navigation property assignments for identityGovernance",
					"description": "Delete navigation property assignments for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/assignments/{{$parameter[\"accessPackageAssignment-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Get Assignments",
					"value": "Identity Governance Entitlement Management Get Assignments",
					"action": "Get assignments from identityGovernance",
					"description": "The assignment of an access package to a subject for a period of time.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignments/{{$parameter[\"accessPackageAssignment-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Update Assignments",
					"value": "Identity Governance Entitlement Management Update Assignments",
					"action": "Update the navigation property assignments in identityGovernance",
					"description": "Update the navigation property assignments in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/assignments/{{$parameter[\"accessPackageAssignment-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignments Get Access Package",
					"value": "Identity Governance Entitlement Management Assignments Get Access Package",
					"action": "Get accessPackage from identityGovernance",
					"description": "Read-only. Nullable. Supports $filter (eq) on the id property and $expand query parameters.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignments/{{$parameter[\"accessPackageAssignment-id\"]}}/accessPackage"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignments Get Assignment Policy",
					"value": "Identity Governance Entitlement Management Assignments Get Assignment Policy",
					"action": "Get assignmentPolicy from identityGovernance",
					"description": "Read-only. Supports $filter (eq) on the id property and $expand query parameters.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignments/{{$parameter[\"accessPackageAssignment-id\"]}}/assignmentPolicy"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignments Get Target",
					"value": "Identity Governance Entitlement Management Assignments Get Target",
					"action": "Get target from identityGovernance",
					"description": "The subject of the access package assignment. Read-only. Nullable. Supports $expand. Supports $filter (eq) on objectId.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/assignments/{{$parameter[\"accessPackageAssignment-id\"]}}/target"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management List Catalogs",
					"value": "Identity Governance Entitlement Management List Catalogs",
					"action": "List catalogs",
					"description": "Retrieve a list of accessPackageCatalog objects.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Create Catalogs",
					"value": "Identity Governance Entitlement Management Create Catalogs",
					"action": "Create accessPackageCatalog",
					"description": "Create a new accessPackageCatalog object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/catalogs"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Delete Catalogs",
					"value": "Identity Governance Entitlement Management Delete Catalogs",
					"action": "Delete navigation property catalogs for identityGovernance",
					"description": "Delete navigation property catalogs for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Get Catalogs",
					"value": "Identity Governance Entitlement Management Get Catalogs",
					"action": "Get catalogs from identityGovernance",
					"description": "A container for access packages.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Update Catalogs",
					"value": "Identity Governance Entitlement Management Update Catalogs",
					"action": "Update the navigation property catalogs in identityGovernance",
					"description": "Update the navigation property catalogs in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs List Access Packages",
					"value": "Identity Governance Entitlement Management Catalogs List Access Packages",
					"action": "Get accessPackages from identityGovernance",
					"description": "The access packages in this catalog. Read-only. Nullable.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Create Access Packages",
					"value": "Identity Governance Entitlement Management Catalogs Create Access Packages",
					"action": "Create new navigation property to accessPackages for identityGovernance",
					"description": "Create new navigation property to accessPackages for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Delete Access Packages",
					"value": "Identity Governance Entitlement Management Catalogs Delete Access Packages",
					"action": "Delete navigation property accessPackages for identityGovernance",
					"description": "Delete navigation property accessPackages for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Get Access Packages",
					"value": "Identity Governance Entitlement Management Catalogs Get Access Packages",
					"action": "Get accessPackages from identityGovernance",
					"description": "The access packages in this catalog. Read-only. Nullable.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Update Access Packages",
					"value": "Identity Governance Entitlement Management Catalogs Update Access Packages",
					"action": "Update the navigation property accessPackages in identityGovernance",
					"description": "Update the navigation property accessPackages in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages List Access Packages Incompatible With",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages List Access Packages Incompatible With",
					"action": "List accessPackagesIncompatibleWith",
					"description": "Retrieve a list of the accessPackage objects that have marked a specified accessPackage as incompatible.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/accessPackagesIncompatibleWith"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Get Access Packages Incompatible With",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Get Access Packages Incompatible With",
					"action": "Get accessPackagesIncompatibleWith from identityGovernance",
					"description": "The access packages that are incompatible with this package. Read-only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/accessPackagesIncompatibleWith/{{$parameter[\"accessPackage-id1\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages List Assignment Policies",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages List Assignment Policies",
					"action": "Get assignmentPolicies from identityGovernance",
					"description": "Get assignmentPolicies from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Create Assignment Policies",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Create Assignment Policies",
					"action": "Create new navigation property to assignmentPolicies for identityGovernance",
					"description": "Create new navigation property to assignmentPolicies for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Delete Assignment Policies",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Delete Assignment Policies",
					"action": "Delete navigation property assignmentPolicies for identityGovernance",
					"description": "Delete navigation property assignmentPolicies for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Get Assignment Policies",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Get Assignment Policies",
					"action": "Get assignmentPolicies from identityGovernance",
					"description": "Get assignmentPolicies from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Update Assignment Policies",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Update Assignment Policies",
					"action": "Update the navigation property assignmentPolicies in identityGovernance",
					"description": "Update the navigation property assignmentPolicies in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Access Package",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Access Package",
					"action": "Get accessPackage from identityGovernance",
					"description": "Access package containing this policy. Read-only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/accessPackage"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Catalog",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Catalog",
					"action": "Get catalog from identityGovernance",
					"description": "Catalog of the access package containing this policy. Read-only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/catalog"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies List Questions",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies List Questions",
					"action": "Get questions from identityGovernance",
					"description": "Get questions from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Create Questions",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Create Questions",
					"action": "Create new navigation property to questions for identityGovernance",
					"description": "Create new navigation property to questions for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Delete Questions",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Delete Questions",
					"action": "Delete navigation property questions for identityGovernance",
					"description": "Delete navigation property questions for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions/{{$parameter[\"accessPackageQuestion-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Questions",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Questions",
					"action": "Get questions from identityGovernance",
					"description": "Get questions from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions/{{$parameter[\"accessPackageQuestion-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Update Questions",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Update Questions",
					"action": "Update the navigation property questions in identityGovernance",
					"description": "Update the navigation property questions in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/assignmentPolicies/{{$parameter[\"accessPackageAssignmentPolicy-id\"]}}/questions/{{$parameter[\"accessPackageQuestion-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Get Catalog",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Get Catalog",
					"action": "Get catalog from identityGovernance",
					"description": "Get catalog from identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/catalog"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Access Packages",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Access Packages",
					"action": "List incompatibleAccessPackages",
					"description": "Retrieve a list of the accessPackage objects that have been marked as incompatible on an accessPackage.  ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleAccessPackages"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Access Packages",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Access Packages",
					"action": "List incompatibleAccessPackages",
					"description": "Retrieve a list of the accessPackage objects that have been marked as incompatible on an accessPackage.  ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleAccessPackages/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Create Ref Incompatible Access Packages",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Create Ref Incompatible Access Packages",
					"action": "Create new navigation property ref to incompatibleAccessPackages for identityGovernance",
					"description": "Create new navigation property ref to incompatibleAccessPackages for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleAccessPackages/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Delete Ref Incompatible Access Packages",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Delete Ref Incompatible Access Packages",
					"action": "Delete ref of navigation property incompatibleAccessPackages for identityGovernance",
					"description": "Delete ref of navigation property incompatibleAccessPackages for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleAccessPackages/{{$parameter[\"accessPackage-id1\"]}}/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Groups",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Groups",
					"action": "List incompatibleGroups",
					"description": "Retrieve a list of the group objects that have been marked as incompatible on an accessPackage.  ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleGroups"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Groups",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Groups",
					"action": "List incompatibleGroups",
					"description": "Retrieve a list of the group objects that have been marked as incompatible on an accessPackage.  ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleGroups/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Create Ref Incompatible Groups",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Create Ref Incompatible Groups",
					"action": "Create new navigation property ref to incompatibleGroups for identityGovernance",
					"description": "Create new navigation property ref to incompatibleGroups for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleGroups/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Packages Delete Ref Incompatible Groups",
					"value": "Identity Governance Entitlement Management Catalogs Access Packages Delete Ref Incompatible Groups",
					"action": "Delete ref of navigation property incompatibleGroups for identityGovernance",
					"description": "Delete ref of navigation property incompatibleGroups for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/incompatibleGroups/{{$parameter[\"group-id\"]}}/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management List Connected Organizations",
					"value": "Identity Governance Entitlement Management List Connected Organizations",
					"action": "List connectedOrganizations",
					"description": "Retrieve a list of connectedOrganization objects.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Create Connected Organizations",
					"value": "Identity Governance Entitlement Management Create Connected Organizations",
					"action": "Create new navigation property to connectedOrganizations for identityGovernance",
					"description": "Create new navigation property to connectedOrganizations for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Delete Connected Organizations",
					"value": "Identity Governance Entitlement Management Delete Connected Organizations",
					"action": "Delete navigation property connectedOrganizations for identityGovernance",
					"description": "Delete navigation property connectedOrganizations for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Get Connected Organizations",
					"value": "Identity Governance Entitlement Management Get Connected Organizations",
					"action": "Get connectedOrganizations from identityGovernance",
					"description": "References to a directory or domain of another organization whose users can request access.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Update Connected Organizations",
					"value": "Identity Governance Entitlement Management Update Connected Organizations",
					"action": "Update the navigation property connectedOrganizations in identityGovernance",
					"description": "Update the navigation property connectedOrganizations in identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations List External Sponsors",
					"value": "Identity Governance Entitlement Management Connected Organizations List External Sponsors",
					"action": "List externalSponsors",
					"description": "Retrieve a list of a connectedOrganization's external sponsors.  The external sponsors are a set of users who can approve requests on behalf of other users from that connected organization.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/externalSponsors"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations Create External Sponsors",
					"value": "Identity Governance Entitlement Management Connected Organizations Create External Sponsors",
					"action": "Create new navigation property to externalSponsors for identityGovernance",
					"description": "Create new navigation property to externalSponsors for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/externalSponsors"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations List Ref External Sponsors",
					"value": "Identity Governance Entitlement Management Connected Organizations List Ref External Sponsors",
					"action": "List externalSponsors",
					"description": "Retrieve a list of a connectedOrganization's external sponsors.  The external sponsors are a set of users who can approve requests on behalf of other users from that connected organization.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/externalSponsors/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations Create Ref External Sponsors",
					"value": "Identity Governance Entitlement Management Connected Organizations Create Ref External Sponsors",
					"action": "Create new navigation property ref to externalSponsors for identityGovernance",
					"description": "Create new navigation property ref to externalSponsors for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/externalSponsors/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations Delete Ref External Sponsors",
					"value": "Identity Governance Entitlement Management Connected Organizations Delete Ref External Sponsors",
					"action": "Delete ref of navigation property externalSponsors for identityGovernance",
					"description": "Delete ref of navigation property externalSponsors for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/externalSponsors/{{$parameter[\"directoryObject-id\"]}}/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations List Internal Sponsors",
					"value": "Identity Governance Entitlement Management Connected Organizations List Internal Sponsors",
					"action": "List internalSponsors",
					"description": "Retrieve a list of a connectedOrganization's internal sponsors.  The internal sponsors are a set of users who can approve requests on behalf of other users from that connected organization.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/internalSponsors"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations Create Internal Sponsors",
					"value": "Identity Governance Entitlement Management Connected Organizations Create Internal Sponsors",
					"action": "Create new navigation property to internalSponsors for identityGovernance",
					"description": "Create new navigation property to internalSponsors for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/internalSponsors"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations List Ref Internal Sponsors",
					"value": "Identity Governance Entitlement Management Connected Organizations List Ref Internal Sponsors",
					"action": "List internalSponsors",
					"description": "Retrieve a list of a connectedOrganization's internal sponsors.  The internal sponsors are a set of users who can approve requests on behalf of other users from that connected organization.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/internalSponsors/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations Create Ref Internal Sponsors",
					"value": "Identity Governance Entitlement Management Connected Organizations Create Ref Internal Sponsors",
					"action": "Create new navigation property ref to internalSponsors for identityGovernance",
					"description": "Create new navigation property ref to internalSponsors for identityGovernance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/internalSponsors/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations Delete Ref Internal Sponsors",
					"value": "Identity Governance Entitlement Management Connected Organizations Delete Ref Internal Sponsors",
					"action": "Delete ref of navigation property internalSponsors for identityGovernance",
					"description": "Delete ref of navigation property internalSponsors for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/internalSponsors/{{$parameter[\"directoryObject-id\"]}}/$ref"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Delete Settings",
					"value": "Identity Governance Entitlement Management Delete Settings",
					"action": "Delete navigation property settings for identityGovernance",
					"description": "Delete navigation property settings for identityGovernance",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identityGovernance/entitlementManagement/settings"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Get Settings",
					"value": "Identity Governance Entitlement Management Get Settings",
					"action": "Get entitlementManagementSettings",
					"description": "Retrieve the properties of an entitlementManagementSettings object.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance/entitlementManagement/settings"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Update Settings",
					"value": "Identity Governance Entitlement Management Update Settings",
					"action": "Update entitlementManagementSettings",
					"description": "Update an existing entitlementManagementSettings object to change one or more of its properties.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance/entitlementManagement/settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Delete Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Delete Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Get Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Get Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Get Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Update Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Update Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Access Package Assignment Approvals"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals List Stages"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals List Stages"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals List Stages"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals List Stages"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals List Stages"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals List Stages"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals List Stages"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals List Stages"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals List Stages"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Create Stages"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Create Stages"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages/{approvalStage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Delete Stages"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Delete Stages"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages/{approvalStage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Get Stages"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Get Stages"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Get Stages"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages/{approvalStage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Update Stages"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/accessPackageAssignmentApprovals/{approval-id}/stages/{approvalStage-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Package Assignment Approvals Update Stages"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Access Packages"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackages<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Access Packages"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Access Packages"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Access Packages"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Access Packages"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Access Packages"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Access Packages"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/accessPackagesIncompatibleWith",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/accessPackagesIncompatibleWith/{accessPackage-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Get Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Get Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Get Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Create Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Create Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Delete Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Delete Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Get Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Get Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Get Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Update Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Update Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/accessPackage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/catalog",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Create Questions"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Create Questions"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Delete Questions"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Delete Questions"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Get Questions"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Get Questions"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Get Questions"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Update Questions"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Assignment Policies Update Questions"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/catalog",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleAccessPackages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleAccessPackages/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleAccessPackages/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Create Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Odata ID",
			"name": "@odata-id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "@odata.id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Create Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleAccessPackages/{accessPackage-id1}/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Delete Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Delete Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "%40id",
			"description": "Delete Uri",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "@id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Delete Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleGroups/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleGroups/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Create Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Odata ID",
			"name": "@odata-id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "@odata.id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Create Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/incompatibleGroups/{group-id}/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Delete Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Delete Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "%40id",
			"description": "Delete Uri",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "@id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Delete Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignmentPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/assignmentPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/assignmentPolicies<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "PUT /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "PUT /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/accessPackage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/catalog",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Create Questions"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Create Questions"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Delete Questions"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Delete Questions"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Get Questions"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Get Questions"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Get Questions"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Update Questions"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Policies Update Questions"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignmentRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/assignmentRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/assignmentRequests<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Assignment Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}/accessPackage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}/assignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Get Assignment"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Get Assignment"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Get Assignment"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}/requestor",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Get Requestor"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Get Requestor"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Get Requestor"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignments"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignments"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignments"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignments"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignments"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignments"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignments"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignments"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Assignments"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/assignments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Assignments"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/assignments<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Assignments"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Assignments"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Assignments"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Assignments"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Assignments"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Assignments"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Assignments"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Assignments"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}/accessPackage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}/assignmentPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Get Assignment Policy"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Get Assignment Policy"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Get Assignment Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}/target",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Get Target"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Get Target"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Get Target"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Catalogs"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Catalogs"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Catalogs"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Catalogs"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Catalogs"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Catalogs"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Catalogs"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Catalogs"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Catalogs"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/catalogs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Catalogs"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/catalogs<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Catalogs"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Catalogs"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Catalogs"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Catalogs"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Catalogs"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Catalogs"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Catalogs"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Catalogs"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs List Access Packages"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Create Access Packages"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Create Access Packages"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Delete Access Packages"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Delete Access Packages"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Get Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Get Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Get Access Packages"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Update Access Packages"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Update Access Packages"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/accessPackagesIncompatibleWith",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/accessPackagesIncompatibleWith/{accessPackage-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Get Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Get Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Get Access Packages Incompatible With"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Create Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Create Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Delete Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Delete Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Get Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Get Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Get Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Update Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Update Assignment Policies"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/accessPackage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Access Package"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/catalog",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies List Questions"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Create Questions"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Create Questions"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Delete Questions"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Delete Questions"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Questions"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Questions"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Get Questions"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Update Questions"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/assignmentPolicies/{accessPackageAssignmentPolicy-id}/questions/{accessPackageQuestion-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Assignment Policies Update Questions"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/catalog",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Get Catalog"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleAccessPackages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleAccessPackages/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleAccessPackages/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Create Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "Odata ID",
			"name": "@odata-id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "@odata.id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Create Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleAccessPackages/{accessPackage-id1}/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Delete Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Delete Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "%40id",
			"description": "Delete Uri",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "@id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Delete Ref Incompatible Access Packages"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleGroups/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages List Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleGroups/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Create Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "Odata ID",
			"name": "@odata-id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "@odata.id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Create Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/incompatibleGroups/{group-id}/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Delete Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Delete Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "%40id",
			"description": "Delete Uri",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "@id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Packages Delete Ref Incompatible Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/connectedOrganizations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management List Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Create Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Connected Organizations"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Create External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Create External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Create Ref External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Odata ID",
			"name": "@odata-id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "@odata.id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Create Ref External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/{directoryObject-id}/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Delete Ref External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Delete Ref External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "%40id",
			"description": "Delete Uri",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "@id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Delete Ref External Sponsors"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Create Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Create Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations List Ref Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Create Ref Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "Odata ID",
			"name": "@odata-id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "@odata.id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Create Ref Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/{directoryObject-id}/$ref",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Delete Ref Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Delete Ref Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "%40id",
			"description": "Delete Uri",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "@id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Delete Ref Internal Sponsors"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identityGovernance/entitlementManagement/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Settings"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Delete Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /identityGovernance/entitlementManagement/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Settings"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Settings"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Get Settings"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Settings"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance/entitlementManagement/settings<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Entitlement Management"
					],
					"operation": [
						"Identity Governance Entitlement Management Update Settings"
					]
				}
			}
		},
];

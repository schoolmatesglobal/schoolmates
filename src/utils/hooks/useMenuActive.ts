/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable  @typescript-eslint/no-explicit-any
import { useMemo } from 'react'
import isPlainObject from 'lodash/isPlainObject'
import type { NavigationTree } from '@/@types/navigation'

interface NavInfo extends NavigationTree {
    parentKey?: string
}

const getRouteInfo = (
    navTree: NavInfo | NavInfo[],
    key: string,
): NavInfo | undefined => {
    if (!Array.isArray(navTree) && navTree.key === key) {
        return navTree
    }
    let activedRoute: NavInfo | undefined
    let isIncludeActivedRoute = false
    for (const p in navTree) {
        if (
            p !== 'icon' &&
            // eslint-disable-next-line no-prototype-builtins
            navTree.hasOwnProperty(p) &&
            typeof (navTree as any)[p] === 'object'
        ) {
            if (
                isPlainObject((navTree as any)[p]) &&
                (navTree as any)[p].subMenu?.length > 0
            ) {
                if (
                    (navTree as any)[p].subMenu.some(
                        (el: NavInfo) => el.key === key,
                    )
                ) {
                    isIncludeActivedRoute = true
                }
            }

            activedRoute = getRouteInfo((navTree as any)[p], key)

            if (activedRoute) {
                if (isIncludeActivedRoute) {
                    activedRoute.parentKey = (navTree as any)[p].key
                }

                return activedRoute
            }
        }
    }
    return activedRoute
}

// Helper function to find parent menu item for child routes
const findParentMenuForChildRoute = (
    navTree: NavigationTree[],
    routeKey: string,
): NavInfo | undefined => {
    // Check if the route key follows a pattern like 'parent.child.action'
    // and find the corresponding parent menu item
    const routeParts = routeKey.split('.')
    
    // Try to find parent by removing the last part (action) from the route key
    if (routeParts.length > 1) {
        const parentKey = routeParts.slice(0, -1).join('.')
        
        // Recursively search for the parent key in navigation tree
        const findInTree = (tree: NavigationTree[]): NavInfo | undefined => {
            for (const item of tree) {
                if (item.key === parentKey) {
                    return {
                        ...item,
                        parentKey: findParentKey(navTree, parentKey)
                    }
                }
                if (item.subMenu && item.subMenu.length > 0) {
                    const found = findInTree(item.subMenu)
                    if (found) return found
                }
            }
            return undefined
        }
        
        return findInTree(navTree)
    }
    
    return undefined
}

// Helper function to find the parent key of a given menu item
const findParentKey = (
    navTree: NavigationTree[],
    targetKey: string,
): string | undefined => {
    const findParent = (tree: NavigationTree[], parentKey?: string): string | undefined => {
        for (const item of tree) {
            if (item.key === targetKey) {
                return parentKey
            }
            if (item.subMenu && item.subMenu.length > 0) {
                const found = findParent(item.subMenu, item.key)
                if (found !== undefined) return found
            }
        }
        return undefined
    }
    
    return findParent(navTree)
}

const findNestedRoute = (navTree: NavigationTree[], key: string): boolean => {
    const found = navTree.find((node) => {
        return node.key === key
    })
    if (found) {
        return true
    }
    return navTree.some((c) => findNestedRoute(c.subMenu, key))
}

const getTopRouteKey = (
    navTree: NavigationTree[],
    key: string,
): NavigationTree => {
    let foundNav = {} as NavigationTree
    navTree.forEach((nav) => {
        if (findNestedRoute([nav], key)) {
            foundNav = nav
        }
    })
    
    // If no direct match found, try to find parent for child routes
    if (!foundNav.key && key) {
        const routeParts = key.split('.')
        if (routeParts.length > 1) {
            const parentKey = routeParts.slice(0, -1).join('.')
            navTree.forEach((nav) => {
                if (findNestedRoute([nav], parentKey)) {
                    foundNav = nav
                }
            })
        }
    }
    
    return foundNav
}

function useMenuActive(navTree: NavigationTree[], key: string) {
    const activedRoute = useMemo(() => {
        let route = getRouteInfo(navTree, key)
        
        // If no direct match found, try to find parent menu for child routes
        if (!route && key) {
            route = findParentMenuForChildRoute(navTree, key)
        }
        
        return route
    }, [navTree, key])

    const includedRouteTree = useMemo(() => {
        const included = getTopRouteKey(navTree, key)
        return included
    }, [navTree, key])

    return { activedRoute, includedRouteTree }
}

export default useMenuActive

const GRAPHQL_URL =
  process.env.NEXT_PUBLIC_GRAPHQL_URL || 'http://localhost:3000/graphql';

type GraphQLErrorItem = {
  message: string;
  extensions?: {
    code?: string;
    stacktrace?: string[];
  };
};

type GraphQLResponse<T> = {
  data?: T;
  errors?: GraphQLErrorItem[];
};

export async function graphqlFetch<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables,
      }),
      cache: 'no-store',
    });
  } catch {
    throw new Error(
      'Could not connect to the backend. Make sure the Nest API is running on port 3000 and CORS is enabled.',
    );
  }

  const result: GraphQLResponse<T> = await response.json();

  if (result.errors?.length) {
    throw new Error(result.errors.map((error) => error.message).join(' | '));
  }

  if (!result.data) {
    throw new Error('No data returned from GraphQL.');
  }

  return result.data;
}